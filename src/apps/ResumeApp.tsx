import React, { useState } from 'react';
import { Printer, Copy, Check, ExternalLink } from 'lucide-react';
import { HACKIFYPRO_PROFILE, PERSONAL_PROFILE, SKILL_DOMAINS } from '../data/profile';
import { PROJECTS } from '../data/projects';

export default function ResumeApp() {
  const [copied, setCopied] = useState(false);

  const handleCopySummary = async () => {
    const text = [
      `${PERSONAL_PROFILE.name} — ${PERSONAL_PROFILE.role}`,
      `Email: ${PERSONAL_PROFILE.email}`,
      `Website: ${PERSONAL_PROFILE.website}`,
      `GitHub: ${PERSONAL_PROFILE.github}`,
      `HackifyPro: ${HACKIFYPRO_PROFILE.email} | ${HACKIFYPRO_PROFILE.phoneDisplay}`,
      `Interests: ${PERSONAL_PROFILE.interests.join(', ')}`,
      `Languages: ${PERSONAL_PROFILE.languages.join(', ')}`,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard fallback
    }
  };

  return (
    <div className="p-5 sm:p-7 space-y-6 text-slate-800 dark:text-emerald-50">
      {/* Header Bar */}
      <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-200 dark:border-emerald-500/15">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">
            {PERSONAL_PROFILE.name}
          </h1>
          <p className="text-sm text-emerald-700 dark:text-emerald-400 font-medium">
            {PERSONAL_PROFILE.role}
          </p>
          <p className="text-xs text-slate-500 dark:text-emerald-200/70">
            {PERSONAL_PROFILE.email} · {HACKIFYPRO_PROFILE.phoneDisplay} · nileshbarela.site
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-emerald-500/25 hover:bg-slate-100 dark:hover:bg-emerald-500/10 text-xs font-medium transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy Contact'}</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Sheet</span>
          </button>
        </div>
      </div>

      {/* Summary */}
      <section className="space-y-2">
        <h2 className="text-xs font-semibold tracking-wide text-emerald-700 dark:text-emerald-400">
          Profile Summary
        </h2>
        <p className="text-sm leading-relaxed text-slate-700 dark:text-emerald-100/85">
          {PERSONAL_PROFILE.bio}
        </p>
      </section>

      {/* Venture & Engineering */}
      <section className="space-y-2">
        <h2 className="text-xs font-semibold tracking-wide text-emerald-700 dark:text-emerald-400">
          Leadership & Venture
        </h2>
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-emerald-950/30 border border-slate-200 dark:border-emerald-500/15 space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
              Founder — {HACKIFYPRO_PROFILE.brand}
            </h3>
            <span className="text-xs text-slate-500 dark:text-emerald-200/70">
              {HACKIFYPRO_PROFILE.email}
            </span>
          </div>
          <p className="text-xs leading-relaxed text-slate-600 dark:text-emerald-100/80">
            {HACKIFYPRO_PROFILE.overview}
          </p>
        </div>
      </section>

      {/* Projects */}
      <section className="space-y-2.5">
        <h2 className="text-xs font-semibold tracking-wide text-emerald-700 dark:text-emerald-400">
          Selected Projects
        </h2>
        <div className="space-y-2.5">
          {PROJECTS.map((project) => (
            <div
              key={project.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-slate-200/70 dark:border-emerald-500/10 last:border-0"
            >
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-white">
                  {project.name}{' '}
                  <span className="text-xs font-normal text-slate-500 dark:text-emerald-300/75">
                    — {project.status}
                  </span>
                </p>
                <p className="text-xs text-slate-600 dark:text-emerald-200/70">{project.tagline}</p>
              </div>
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400 hover:underline shrink-0"
                >
                  <span>GitHub</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Core Domains & Languages */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <h2 className="text-xs font-semibold tracking-wide text-emerald-700 dark:text-emerald-400">
            Core Disciplines
          </h2>
          <p className="text-xs leading-relaxed text-slate-700 dark:text-emerald-100/80">
            {SKILL_DOMAINS.map((d) => d.name).join(' · ')}
          </p>
        </div>
        <div className="space-y-2">
          <h2 className="text-xs font-semibold tracking-wide text-emerald-700 dark:text-emerald-400">
            Languages
          </h2>
          <p className="text-xs leading-relaxed text-slate-700 dark:text-emerald-100/80">
            {PERSONAL_PROFILE.languages.join(' · ')}
          </p>
        </div>
      </section>
    </div>
  );
}
