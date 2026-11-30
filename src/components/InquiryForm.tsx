import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, Send, Mail, MessageCircle } from 'lucide-react';
import { HACKIFYPRO_PROFILE, PERSONAL_PROFILE } from '../data/profile';
import { useOS } from '../context/OSContext';

interface InquiryFormProps {
  defaultService?: string;
  source?: string;
  compact?: boolean;
}

const SERVICE_OPTIONS = [
  'Professional Business Website',
  'Android / Web Application',
  'Custom Software Development',
  'ERP & CRM Solution',
  'Business Process Automation',
  'Technical Consultation',
  'General / Collaboration Inquiry',
];

export const InquiryForm: React.FC<InquiryFormProps> = ({
  defaultService = SERVICE_OPTIONS[0],
  source = 'contact-app',
  compact = false,
}) => {
  const { addNotification } = useOS();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState(defaultService);
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [referenceId, setReferenceId] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setStatus('error');
      setFeedback('Please enter your name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setStatus('error');
      setFeedback('Please share a brief description of your inquiry (at least 10 characters).');
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          company: company.trim(),
          service,
          message: message.trim(),
          website_url: honeypot,
          source,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        id?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setStatus('error');
        setFeedback(
          data.error ||
            'Could not submit via the server right now. Please reach out directly via Email or WhatsApp below.'
        );
        return;
      }

      setStatus('success');
      setReferenceId(data.id || '');
      setFeedback('Your inquiry has been validated and saved securely.');
      addNotification('Inquiry Submitted', `Reference ${data.id || 'confirmed'} recorded.`, 'contact');
      setName('');
      setEmail('');
      setPhone('');
      setCompany('');
      setMessage('');
    } catch {
      setStatus('error');
      setFeedback(
        'Network error reaching the inquiry endpoint. Please use Email or WhatsApp for immediate contact.'
      );
    }
  };

  const mailtoDirect = `mailto:${
    source === 'hackifypro-app' ? HACKIFYPRO_PROFILE.email : PERSONAL_PROFILE.email
  }?subject=${encodeURIComponent(`[Inquiry] ${service} — ${name || 'Website Visitor'}`)}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nCompany: ${company}\n\n${message}`
  )}`;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {/* Honeypot field hidden from human users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`website_url_${source}`}>Leave blank</label>
        <input
          id={`website_url_${source}`}
          name="website_url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className={`grid grid-cols-1 ${compact ? '' : 'sm:grid-cols-2'} gap-3`}>
        <div>
          <label className="block text-xs font-medium text-slate-600 dark:text-emerald-200/80 mb-1.5">
            Full Name *
          </label>
          <input
            type="text"
            required
            maxLength={100}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full min-h-[42px] px-3 py-2 text-sm rounded-lg bg-slate-50 dark:bg-black/40 border border-slate-200 dark:border-emerald-500/20 text-slate-900 dark:text-emerald-50 placeholder:text-slate-400 dark:placeholder:text-emerald-200/35 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 dark:text-emerald-200/80 mb-1.5">
            Email Address *
          </label>
          <input
            type="email"
            required
            maxLength={254}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full min-h-[42px] px-3 py-2 text-sm rounded-lg bg-slate-50 dark:bg-black/40 border border-slate-200 dark:border-emerald-500/20 text-slate-900 dark:text-emerald-50 placeholder:text-slate-400 dark:placeholder:text-emerald-200/35 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
          />
        </div>
      </div>

      <div className={`grid grid-cols-1 ${compact ? '' : 'sm:grid-cols-2'} gap-3`}>
        <div>
          <label className="block text-xs font-medium text-slate-600 dark:text-emerald-200/80 mb-1.5">
            Phone / WhatsApp (Optional)
          </label>
          <input
            type="tel"
            maxLength={32}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 ..."
            className="w-full min-h-[42px] px-3 py-2 text-sm rounded-lg bg-slate-50 dark:bg-black/40 border border-slate-200 dark:border-emerald-500/20 text-slate-900 dark:text-emerald-50 placeholder:text-slate-400 dark:placeholder:text-emerald-200/35 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 dark:text-emerald-200/80 mb-1.5">
            Service / Topic
          </label>
          <select
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full min-h-[42px] px-3 py-2 text-sm rounded-lg bg-slate-50 dark:bg-[#07120e] border border-slate-200 dark:border-emerald-500/20 text-slate-900 dark:text-emerald-50 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      {!compact && (
        <div>
          <label className="block text-xs font-medium text-slate-600 dark:text-emerald-200/80 mb-1.5">
            Company / Organization (Optional)
          </label>
          <input
            type="text"
            maxLength={120}
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Business or organization name"
            className="w-full min-h-[42px] px-3 py-2 text-sm rounded-lg bg-slate-50 dark:bg-black/40 border border-slate-200 dark:border-emerald-500/20 text-slate-900 dark:text-emerald-50 placeholder:text-slate-400 dark:placeholder:text-emerald-200/35 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
          />
        </div>
      )}

      <div>
        <label className="block text-xs font-medium text-slate-600 dark:text-emerald-200/80 mb-1.5">
          Project Details *
        </label>
        <textarea
          rows={compact ? 3 : 4}
          required
          maxLength={2500}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Outline your goals, timeline, or technical requirements..."
          className="w-full px-3 py-2.5 text-sm rounded-lg bg-slate-50 dark:bg-black/40 border border-slate-200 dark:border-emerald-500/20 text-slate-900 dark:text-emerald-50 placeholder:text-slate-400 dark:placeholder:text-emerald-200/35 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 resize-y"
        />
      </div>

      {status === 'error' && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-700 dark:text-red-300 text-xs"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{feedback}</span>
        </div>
      )}

      {status === 'success' && (
        <div
          role="status"
          className="flex items-start gap-2.5 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-800 dark:text-emerald-200 text-xs"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-500" />
          <div>
            <p className="font-medium">{feedback}</p>
            {referenceId && (
              <p className="mt-0.5 font-mono text-[11px] opacity-80">Reference ID: {referenceId}</p>
            )}
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2.5 pt-1">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 text-white text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
        >
          <Send className="w-4 h-4" />
          <span>{status === 'submitting' ? 'Sending...' : 'Submit Inquiry'}</span>
        </button>

        <a
          href={mailtoDirect}
          className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-lg border border-slate-200 dark:border-emerald-500/25 hover:bg-slate-100 dark:hover:bg-emerald-500/10 text-slate-700 dark:text-emerald-100 text-sm font-medium transition-colors whitespace-nowrap"
        >
          <Mail className="w-4 h-4" />
          <span>Open Email App</span>
        </a>

        <a
          href={HACKIFYPRO_PROFILE.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-lg border border-cyan-500/30 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-800 dark:text-cyan-200 text-sm font-medium transition-colors whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp</span>
        </a>
      </div>
    </form>
  );
};
