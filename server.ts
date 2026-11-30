import 'dotenv/config';
import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';
const DATA_DIR = path.resolve(__dirname, 'data');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');

const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map<string, number[]>();

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 254;
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, maxLen);
}

function getClientIp(req: express.Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.ip || 'unknown';
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const recent = (rateBuckets.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_REQUESTS) {
    const oldest = recent[0];
    const retryAfterSec = Math.max(1, Math.ceil((RATE_WINDOW_MS - (now - oldest)) / 1000));
    rateBuckets.set(ip, recent);
    return { allowed: false, retryAfterSec };
  }
  recent.push(now);
  rateBuckets.set(ip, recent);
  return { allowed: true, retryAfterSec: 0 };
}

function isSafeWebhookUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '0.0.0.0' ||
      host === '::1' ||
      host === '169.254.169.254' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

interface StoredInquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
  source: string;
  createdAt: string;
}

async function persistInquiry(entry: StoredInquiry): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  let existing: StoredInquiry[] = [];
  try {
    const raw = await fs.readFile(INQUIRIES_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed;
    }
  } catch {
    existing = [];
  }
  existing.push(entry);
  await fs.writeFile(INQUIRIES_FILE, JSON.stringify(existing, null, 2), 'utf8');
}

async function startServer(): Promise<void> {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'nilesh-os', timestamp: new Date().toISOString() });
  });

  app.post('/api/inquiries', async (req, res) => {
    const ip = getClientIp(req);
    const rate = checkRateLimit(ip);
    if (!rate.allowed) {
      res.setHeader('Retry-After', String(rate.retryAfterSec));
      res.status(429).json({
        ok: false,
        error: `Too many inquiry submissions. Please wait ${rate.retryAfterSec} seconds or contact via email/WhatsApp directly.`,
      });
      return;
    }

    const body = req.body && typeof req.body === 'object' ? req.body : {};

    // Honeypot anti-spam trap
    const honeypot = sanitizeText((body as Record<string, unknown>).website_url, 120);
    if (honeypot.length > 0) {
      res.status(400).json({ ok: false, error: 'Invalid submission detected.' });
      return;
    }

    const name = sanitizeText((body as Record<string, unknown>).name, 100);
    const email = sanitizeText((body as Record<string, unknown>).email, 254);
    const phone = sanitizeText((body as Record<string, unknown>).phone, 32);
    const company = sanitizeText((body as Record<string, unknown>).company, 120);
    const service = sanitizeText((body as Record<string, unknown>).service, 100) || 'General Inquiry';
    const message = sanitizeText((body as Record<string, unknown>).message, 2500);
    const source = sanitizeText((body as Record<string, unknown>).source, 40) || 'contact-app';

    if (name.length < 2) {
      res.status(400).json({ ok: false, error: 'Please enter your full name (at least 2 characters).' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
      return;
    }
    if (message.length < 10) {
      res.status(400).json({ ok: false, error: 'Please provide project or inquiry details (at least 10 characters).' });
      return;
    }

    const inquiry: StoredInquiry = {
      id: `INQ-${crypto.randomBytes(4).toString('hex').toUpperCase()}`,
      name,
      email,
      phone,
      company,
      service,
      message,
      source,
      createdAt: new Date().toISOString(),
    };

    try {
      await persistInquiry(inquiry);
    } catch (err) {
      console.error('Failed to persist inquiry:', err);
      res.status(500).json({
        ok: false,
        error: 'Unable to save your inquiry on the server right now. Please use the direct Email or WhatsApp buttons.',
      });
      return;
    }

    let delivery: 'stored' | 'forwarded' = 'stored';
    const webhook = process.env.INQUIRY_WEBHOOK_URL?.trim();
    if (webhook && isSafeWebhookUrl(webhook)) {
      try {
        const response = await fetch(webhook, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(inquiry),
          signal: AbortSignal.timeout(4000),
        });
        if (response.ok) {
          delivery = 'forwarded';
        }
      } catch (err) {
        console.warn('Optional inquiry webhook forwarding failed:', err);
      }
    }

    res.status(201).json({
      ok: true,
      id: inquiry.id,
      createdAt: inquiry.createdAt,
      delivery,
    });
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`NILESH OS server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start NILESH OS server:', err);
  process.exit(1);
});
