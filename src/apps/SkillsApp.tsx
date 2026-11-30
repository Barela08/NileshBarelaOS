import React, { useState } from 'react';
import { SKILL_DOMAINS, PERSONAL_PROFILE } from '../data/profile';

export default function SkillsApp() {
  const [selectedDomain, setSelectedDomain] = useState<string>('all');

  const visibleDomains =
    selectedDomain === 'all'
      ? SKILL_DOMAINS
      : SKILL_DOMAINS.filter((d) => d.id === selectedDomain);

  return (
    <div className="p-5 sm:p-7 space-y-6 text-slate-800 dark:text-emerald-50">
      <div className="space-y-1.5">
        <h1 className="text-xl font-semibold text-slate-900 dark:text-white">
          Skills & Technologies
        </h1>
        <p className="text-xs text-slate-500 dark:text-emerald-200/65">
          Technical capabilities spanning web, mobile, AI/ML, security, and operational automation
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Skill category filter">
        <button
          type="button"
          role="tab"
          aria-selected={selectedDomain === 'all'}
          onClick={() => setSelectedDomain('all')}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
            selectedDomain === 'all'
              ? 'bg-emerald-600 text-white'
              : 'bg-slate-100 dark:bg-emerald-950/40 text-slate-600 dark:text-emerald-200/75 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          All Domains
        </button>
        {SKILL_DOMAINS.map((domain) => (
          <button
            key={domain.id}
            type="button"
            role="tab"
            aria-selected={selectedDomain === domain.id}
            onClick={() => setSelectedDomain(domain.id)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
              selectedDomain === domain.id
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-100 dark:bg-emerald-950/40 text-slate-600 dark:text-emerald-200/75 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {domain.name}
          </button>
        ))}
      </div>

      {/* Domains Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {visibleDomains.map((domain) => (
          <div
            key={domain.id}
            className="p-4 rounded-xl bg-slate-50 dark:bg-emerald-950/30 border border-slate-200 dark:border-emerald-500/15 space-y-2.5"
          >
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">{domain.name}</h2>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-emerald-100/75">
              {domain.summary}
            </p>
            <p className="text-xs font-medium text-emerald-700 dark:text-emerald-300 pt-2 border-t border-slate-200 dark:border-emerald-500/10">
              {domain.items.join(' · ')}
            </p>
          </div>
        ))}
      </div>

      {/* Spoken Languages */}
      <div className="p-4 rounded-xl bg-slate-50 dark:bg-emerald-950/25 border border-slate-200 dark:border-emerald-500/15 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-slate-900 dark:text-white">
          Communication Languages
        </span>
        <span className="text-xs text-slate-600 dark:text-emerald-200/80">
          {PERSONAL_PROFILE.languages.join(' · ')}
        </span>
      </div>
    </div>
  );
}
