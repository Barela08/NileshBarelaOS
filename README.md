# NILESH OS — Adaptive Portfolio for Nilesh Barela & HackifyPro

An adaptive, operating-system-styled portfolio web application for **Nilesh Barela** (Developer & Founder of **HackifyPro**), designed for independent deployment at `os.nileshbarela.site` (configurable via `VITE_SITE_URL`).

## Adaptive Platform Experience

NILESH OS inspects the visitor's platform, touch capabilities, and viewport dimensions via `src/utils/platformDetector.ts` and renders an appropriate shell:

- **Windows Desktop (`windows`)**: Desktop icons, right-click context menu, Start Menu, centered translucent Taskbar, System Tray, Notification Center, and draggable/resizable/snappable windows. (Also serves as the default desktop fallback.)
- **macOS Desktop (`macos`)**: Top Menu Bar with active app menus and Control Center, right-aligned desktop icons, traffic-light window controls, Launchpad overlay, and bottom magnifying Dock.
- **iOS Mobile (`ios`)**: Lock screen with decorative Face ID scan & swipe-up unlock, Dynamic Island status bar, home widgets, squircle app grid, long-press quick menu, App Library, and bottom dock.
- **Android Mobile (`android`)**: Lock screen with fingerprint unlock, expandable Notification Shade & Quick Settings tiles, App Drawer, and Back / Home / Recents navigation bar.
- **Universal Mobile (`universal-mobile`)**: Touch-first responsive shell for other mobile browsers and viewports.

Visitors can also switch shells manually anytime inside **Settings → Adaptive OS Shell Experience**.

## Project Structure

```text
├── index.html                  # SEO metadata, fonts, JSON-LD Person & Organization schema
├── public/
│   ├── robots.txt
│   └── sitemap.xml
├── server.ts                   # Express server + Vite dev middleware + validated /api/inquiries
├── src/
│   ├── apps/                   # 14 lazy-loaded OS applications
│   │   ├── AboutApp.tsx
│   │   ├── BrowserApp.tsx
│   │   ├── ContactApp.tsx
│   │   ├── FileExplorerApp.tsx
│   │   ├── GalleryApp.tsx
│   │   ├── HackifyProApp.tsx
│   │   ├── ProjectsApp.tsx
│   │   ├── ResumeApp.tsx
│   │   ├── SettingsApp.tsx
│   │   ├── SkillsApp.tsx
│   │   ├── SystemInfoApp.tsx
│   │   ├── TerminalApp.tsx
│   │   ├── ThemeCustomizerApp.tsx
│   │   └── TrashApp.tsx
│   ├── components/             # BootScreen, LockScreen, DesktopWindow, InquiryForm, SpotlightModal
│   ├── context/OSContext.tsx   # Window manager, theme, notifications, trash, preferences
│   ├── data/                   # Editable profile, HackifyPro, projects, apps, and virtual filesystem
│   ├── shells/                 # Windows, macOS, iOS, Android, and Universal Mobile shells
│   ├── types/os.ts
│   └── utils/                  # Platform detection & optional Web Audio clicks
└── README.md
```

## Setup & Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and adjust values as needed:
   - `VITE_SITE_URL`: Canonical subdomain URL (defaults to `https://os.nileshbarela.site`).
   - `INQUIRY_WEBHOOK_URL`: Optional HTTPS webhook endpoint to forward validated inquiries.
3. Run the development server (port `3000`):
   ```bash
   npm run dev
   ```

## Build, Verification & Production

- Type-check:
  ```bash
  npm run lint
  ```
- Build client bundle:
  ```bash
  npm run build
  ```
- Run production server (`NODE_ENV=production`):
  ```bash
  NODE_ENV=production npm start
  ```

## Security & Privacy Notes

- All contact form submissions are validated on both client and server (`POST /api/inquiries`), include an anti-spam honeypot field, and enforce IP-based rate limiting (5 submissions per 15 minutes).
- No secrets or API keys are exposed in client-side code.
- Sound effects are disabled by default and can be toggled in Settings.
