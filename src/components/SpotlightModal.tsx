import React, { useMemo, useState } from 'react';
import { Search, ArrowRight } from 'lucide-react';
import { APP_LIST } from '../data/apps';
import { PROJECTS } from '../data/projects';
import { useOS } from '../context/OSContext';
import { AppIcon } from './AppIcon';

export const SpotlightModal: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen, openApp } = useOS();
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const apps = APP_LIST.filter(
      (a) =>
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q)
    );
    const projects = q
      ? PROJECTS.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.tagline.toLowerCase().includes(q)
        )
      : [];
    return { apps, projects };
  }, [query]);

  if (!isSearchOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[500] bg-black/50 backdrop-blur-sm flex items-start justify-center pt-20 px-4"
      onClick={() => setIsSearchOpen(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-2xl bg-white/95 dark:bg-[#07120d]/95 backdrop-blur-2xl border border-slate-200 dark:border-emerald-500/30 shadow-2xl overflow-hidden"
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200 dark:border-emerald-500/20">
          <Search className="w-4 h-4 text-emerald-500 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search NILESH OS apps and projects..."
            autoFocus
            className="w-full bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
          />
          <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-100 dark:bg-emerald-950 text-slate-500 dark:text-emerald-300">
            ESC
          </kbd>
        </div>

        <div className="max-h-80 overflow-y-auto os-scroll p-2 space-y-1">
          {results.apps.map((app) => (
            <button
              key={app.id}
              type="button"
              onClick={() => {
                openApp(app.id);
                setQuery('');
              }}
              className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-emerald-500/15 text-left transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <AppIcon appId={app.id} size="sm" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                    {app.title}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-emerald-200/70 truncate">
                    {app.description}
                  </p>
                </div>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
            </button>
          ))}

          {results.projects.map((proj) => (
            <button
              key={proj.id}
              type="button"
              onClick={() => {
                openApp('projects');
                setQuery('');
              }}
              className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-cyan-500/15 text-left transition-colors cursor-pointer"
            >
              <div className="min-w-0">
                <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                  {proj.name} · <span className="text-cyan-500">{proj.status}</span>
                </p>
                <p className="text-[11px] text-slate-500 dark:text-emerald-200/70 truncate">
                  {proj.tagline}
                </p>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-cyan-500 shrink-0" />
            </button>
          ))}

          {results.apps.length === 0 && results.projects.length === 0 && (
            <p className="p-4 text-xs text-center text-slate-500 dark:text-emerald-200/60">
              No matching apps or projects found.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
