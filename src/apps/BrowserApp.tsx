import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCw, ExternalLink, Lock, Globe } from 'lucide-react';
import { HACKIFYPRO_PROFILE, PERSONAL_PROFILE, SITE_CONFIG } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { useOS } from '../context/OSContext';

interface BookmarkItem {
  label: string;
  url: string;
  external?: boolean;
}

const BOOKMARKS: BookmarkItem[] = [
  { label: 'os://home', url: 'os://home' },
  { label: 'os://hackifypro', url: 'os://hackifypro' },
  { label: 'os://projects', url: 'os://projects' },
  { label: 'nileshbarela.site', url: PERSONAL_PROFILE.website, external: true },
  { label: 'github.com/Barela08', url: PERSONAL_PROFILE.github, external: true },
];

export default function BrowserApp() {
  const { openApp } = useOS();
  const [history, setHistory] = useState<string[]>(['os://home']);
  const [index, setIndex] = useState(0);
  const [addressInput, setAddressInput] = useState('os://home');

  const currentUrl = history[index] || 'os://home';

  const navigateTo = (url: string) => {
    const trimmed = url.trim();
    if (!trimmed) return;
    if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
      const next = [...history.slice(0, index + 1), trimmed];
      setHistory(next);
      setIndex(next.length - 1);
      setAddressInput(trimmed);
      return;
    }
    const normalized = trimmed.startsWith('os://') ? trimmed : `os://${trimmed}`;
    const next = [...history.slice(0, index + 1), normalized];
    setHistory(next);
    setIndex(next.length - 1);
    setAddressInput(normalized);
  };

  const canBack = index > 0;
  const canForward = index < history.length - 1;

  const isExternal = currentUrl.startsWith('http://') || currentUrl.startsWith('https://');

  return (
    <div className="flex flex-col h-full text-slate-800 dark:text-emerald-50">
      {/* Browser Address Bar */}
      <div className="px-3 py-2.5 border-b border-slate-200 dark:border-emerald-500/15 space-y-2 shrink-0 bg-slate-50/70 dark:bg-emerald-950/30">
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={!canBack}
            onClick={() => {
              if (!canBack) return;
              const nextIdx = index - 1;
              setIndex(nextIdx);
              setAddressInput(history[nextIdx]);
            }}
            aria-label="Back"
            className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-emerald-500/15 disabled:opacity-35 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            disabled={!canForward}
            onClick={() => {
              if (!canForward) return;
              const nextIdx = index + 1;
              setIndex(nextIdx);
              setAddressInput(history[nextIdx]);
            }}
            aria-label="Forward"
            className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-emerald-500/15 disabled:opacity-35 cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setAddressInput(currentUrl)}
            aria-label="Reload"
            className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-emerald-500/15 cursor-pointer"
          >
            <RotateCw className="w-4 h-4" />
          </button>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              navigateTo(addressInput);
            }}
            className="flex-1 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white dark:bg-black/50 border border-slate-200 dark:border-emerald-500/20"
          >
            <Lock className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
            <input
              type="text"
              value={addressInput}
              onChange={(e) => setAddressInput(e.target.value)}
              aria-label="Browser address bar"
              className="w-full text-xs font-mono bg-transparent focus:outline-none min-w-0"
            />
          </form>
        </div>

        {/* Bookmarks Strip */}
        <div className="flex items-center gap-1.5 overflow-x-auto os-scroll pb-0.5">
          {BOOKMARKS.map((bm) => (
            <button
              key={bm.url}
              type="button"
              onClick={() => navigateTo(bm.url)}
              className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                currentUrl === bm.url
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-200/70 dark:bg-emerald-950/50 text-slate-700 dark:text-emerald-200/80 hover:bg-slate-300/70 dark:hover:bg-emerald-500/20'
              }`}
            >
              {bm.label}
            </button>
          ))}
        </div>
      </div>

      {/* Viewport */}
      <div className="flex-1 overflow-y-auto os-scroll p-5 sm:p-7">
        {isExternal ? (
          <div className="max-w-xl mx-auto my-6 p-6 rounded-2xl bg-slate-50 dark:bg-emerald-950/35 border border-slate-200 dark:border-emerald-500/20 space-y-4">
            <div className="flex items-center gap-3">
              <Globe className="w-6 h-6 text-cyan-500" />
              <div className="min-w-0">
                <h2 className="text-base font-semibold text-slate-900 dark:text-white truncate">
                  External Destination
                </h2>
                <p className="text-xs font-mono text-slate-500 dark:text-emerald-300/80 truncate">
                  {currentUrl}
                </p>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-emerald-100/80">
              External domains such as GitHub and personal sites restrict embedding inside third-party frames for browser security. Open the verified destination directly in a dedicated browser tab.
            </p>
            <div className="flex flex-wrap gap-2">
              <a
                href={currentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium transition-colors"
              >
                <span>Open in New Tab</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={() => navigateTo('os://home')}
                className="px-4 py-2 rounded-lg border border-slate-200 dark:border-emerald-500/25 text-xs font-medium cursor-pointer"
              >
                Return to NILESH OS Home
              </button>
            </div>
          </div>
        ) : currentUrl === 'os://hackifypro' ? (
          <div className="max-w-2xl mx-auto space-y-5">
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                os://hackifypro
              </p>
              <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">
                {HACKIFYPRO_PROFILE.brand}
              </h1>
              <p className="text-sm text-slate-600 dark:text-emerald-100/80">
                {HACKIFYPRO_PROFILE.overview}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {HACKIFYPRO_PROFILE.services.map((svc) => (
                <div
                  key={svc.id}
                  className="p-3.5 rounded-xl bg-slate-50 dark:bg-emerald-950/30 border border-slate-200 dark:border-emerald-500/15"
                >
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">{svc.title}</p>
                  <p className="text-xs text-slate-600 dark:text-emerald-200/75 mt-1">
                    {svc.summary}
                  </p>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => openApp('hackifypro')}
              className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium cursor-pointer"
            >
              Launch Full HackifyPro App
            </button>
          </div>
        ) : currentUrl === 'os://projects' ? (
          <div className="max-w-2xl mx-auto space-y-4">
            <h1 className="text-xl font-semibold text-slate-900 dark:text-white">
              Directory — {PERSONAL_PROFILE.name}
            </h1>
            <div className="space-y-3">
              {PROJECTS.map((p) => (
                <div
                  key={p.id}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-emerald-950/30 border border-slate-200 dark:border-emerald-500/15 flex flex-wrap items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {p.name} · <span className="text-emerald-500 font-normal">{p.status}</span>
                    </p>
                    <p className="text-xs text-slate-600 dark:text-emerald-200/75">{p.tagline}</p>
                  </div>
                  {p.githubUrl && (
                    <a
                      href={p.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-cyan-600 dark:text-cyan-300 hover:underline"
                    >
                      <span>GitHub</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-mono text-emerald-600 dark:text-emerald-400">
                {SITE_CONFIG.proposedSubdomain}
              </p>
              <h1 className="text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white">
                {PERSONAL_PROFILE.name} — NILESH OS Browser
              </h1>
              <p className="text-sm text-slate-600 dark:text-emerald-100/80">
                Quick-jump portal to external websites, GitHub repositories, and HackifyPro pages.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={PERSONAL_PROFILE.website}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-slate-50 dark:bg-emerald-950/30 border border-slate-200 dark:border-emerald-500/15 hover:border-emerald-500/40 transition-colors"
              >
                <p className="text-sm font-semibold text-slate-900 dark:text-white flex items-center justify-between">
                  <span>nileshbarela.site</span>
                  <ExternalLink className="w-4 h-4 text-emerald-500" />
                </p>
                <p className="text-xs text-slate-500 dark:text-emerald-200/70 mt-1">
                  Primary personal website
                </p>
              </a>

              <a
                href="https://github.com/Barela08/mymoney"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-slate-50 dark:bg-emerald-950/30 border border-slate-200 dark:border-emerald-500/15 hover:border-emerald-500/40 transition-colors"
              >
                <p className="text-sm font-semibold text-slate-900 dark:text-white flex items-center justify-between">
                  <span>My Money Manager Repo</span>
                  <ExternalLink className="w-4 h-4 text-cyan-500" />
                </p>
                <p className="text-xs text-slate-500 dark:text-emerald-200/70 mt-1">
                  github.com/Barela08/mymoney
                </p>
              </a>

              <a
                href="https://github.com/Barela08/RESTO-OS"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-slate-50 dark:bg-emerald-950/30 border border-slate-200 dark:border-emerald-500/15 hover:border-emerald-500/40 transition-colors"
              >
                <p className="text-sm font-semibold text-slate-900 dark:text-white flex items-center justify-between">
                  <span>RESTO OS Repo</span>
                  <ExternalLink className="w-4 h-4 text-cyan-500" />
                </p>
                <p className="text-xs text-slate-500 dark:text-emerald-200/70 mt-1">
                  github.com/Barela08/RESTO-OS
                </p>
              </a>

              <button
                type="button"
                onClick={() => navigateTo('os://hackifypro')}
                className="p-4 rounded-xl bg-slate-50 dark:bg-emerald-950/30 border border-slate-200 dark:border-emerald-500/15 hover:border-emerald-500/40 transition-colors text-left cursor-pointer"
              >
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  HackifyPro Overview
                </p>
                <p className="text-xs text-slate-500 dark:text-emerald-200/70 mt-1">
                  Internal studio index
                </p>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
