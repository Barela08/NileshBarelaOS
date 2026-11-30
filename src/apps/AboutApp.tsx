import React from 'react';
import { ExternalLink, Mail, ArrowRight, Terminal, Briefcase, Layers } from 'lucide-react';
import { PERSONAL_PROFILE } from '../data/profile';
import { useOS } from '../context/OSContext';

export default function AboutApp() {
  const { openApp } = useOS();

  return (
    <div className="p-5 sm:p-7 space-y-7 text-slate-800 dark:text-emerald-50">
      {/* Header Identity */}
      <section className="flex flex-col sm:flex-row sm:items-center gap-5 pb-6 border-b border-slate-200 dark:border-emerald-500/15">
        <div className="w-20 h-20 rounded-2xl overflow-hidden border border-emerald-500/25 bg-[#081510] shrink-0">
          <img
            src="/src/assets/images/nilesh_os_emblem_1796072748636.jpg"
            alt="Nilesh Barela OS Emblem"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="space-y-1.5 min-w-0">
          <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
            Developer · Founder of HackifyPro
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white text-balance">
            {PERSONAL_PROFILE.name}
          </h1>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 dark:text-emerald-200/70">
            <a
              href={`mailto:${PERSONAL_PROFILE.email}`}
              className="inline-flex items-center gap-1.5 hover:text-emerald-600 dark:hover:text-emerald-300 transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{PERSONAL_PROFILE.email}</span>
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={PERSONAL_PROFILE.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-emerald-600 dark:hover:text-emerald-300 transition-colors"
            >
              <span>nileshbarela.site</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={PERSONAL_PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-emerald-600 dark:hover:text-emerald-300 transition-colors"
            >
              <span>github.com/Barela08</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </section>

      {/* Biography */}
      <section className="space-y-3 max-w-2xl">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-emerald-100">Overview</h2>
        <p className="text-sm sm:text-[15px] leading-relaxed text-slate-700 dark:text-emerald-100/85">
          {PERSONAL_PROFILE.bio}
        </p>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-emerald-200/70">
          {PERSONAL_PROFILE.approach}
        </p>
      </section>

      {/* Interests & Languages */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-emerald-950/30 border border-slate-200 dark:border-emerald-500/15 space-y-2.5">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Focus Areas</h3>
          <ul className="space-y-1.5 text-sm text-slate-700 dark:text-emerald-100/80">
            {PERSONAL_PROFILE.interests.map((interest) => (
              <li key={interest} className="flex items-center justify-between py-0.5 border-b border-slate-200/70 dark:border-emerald-500/10 last:border-0">
                <span>{interest}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-emerald-950/30 border border-slate-200 dark:border-emerald-500/15 space-y-2">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Languages</h3>
            <p className="text-sm text-slate-700 dark:text-emerald-100/80">
              {PERSONAL_PROFILE.languages.join(' · ')}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-emerald-950/30 border border-slate-200 dark:border-emerald-500/15 space-y-3">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Quick Actions</h3>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => openApp('projects')}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium transition-colors cursor-pointer"
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Explore Projects</span>
              </button>
              <button
                type="button"
                onClick={() => openApp('hackifypro')}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-emerald-500/25 hover:bg-slate-100 dark:hover:bg-emerald-500/10 text-xs font-medium transition-colors cursor-pointer"
              >
                <Briefcase className="w-3.5 h-3.5" />
                <span>HackifyPro</span>
              </button>
              <button
                type="button"
                onClick={() => openApp('terminal')}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-emerald-500/25 hover:bg-slate-100 dark:hover:bg-emerald-500/10 text-xs font-medium transition-colors cursor-pointer"
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>Open Terminal</span>
              </button>
              <button
                type="button"
                onClick={() => openApp('contact')}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-cyan-500/30 text-cyan-700 dark:text-cyan-300 hover:bg-cyan-500/10 text-xs font-medium transition-colors cursor-pointer"
              >
                <span>Get in Touch</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
