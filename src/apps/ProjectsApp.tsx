import React, { useMemo, useState } from 'react';
import { ExternalLink, GitBranch, Search, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import type { ProjectItem, ProjectStatus } from '../types/os';
import { useOS } from '../context/OSContext';

const STATUS_FILTERS: Array<'All' | ProjectStatus> = [
  'All',
  'Active Repository',
  'Prototype',
  'Experiment',
  'Concept',
];

export default function ProjectsApp() {
  const { openApp } = useOS();
  const [filter, setFilter] = useState<'All' | ProjectStatus>('All');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(PROJECTS[0].id);

  const filtered = useMemo(() => {
    return PROJECTS.filter((project) => {
      const matchesFilter = filter === 'All' || project.status === filter;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        project.name.toLowerCase().includes(q) ||
        project.tagline.toLowerCase().includes(q) ||
        project.category.toLowerCase().includes(q) ||
        project.stack.some((s) => s.toLowerCase().includes(q));
      return matchesFilter && matchesQuery;
    });
  }, [filter, query]);

  const activeProject: ProjectItem =
    filtered.find((p) => p.id === selectedId) || filtered[0] || PROJECTS[0];

  return (
    <div className="flex flex-col h-full text-slate-800 dark:text-emerald-50">
      {/* Toolbar */}
      <div className="p-4 border-b border-slate-200 dark:border-emerald-500/15 space-y-3 shrink-0">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-lg font-semibold text-slate-900 dark:text-white">Project Explorer</h1>
            <p className="text-xs text-slate-500 dark:text-emerald-200/60">
              Distinguishing active GitHub repositories, prototypes, experiments, and concepts
            </p>
          </div>
          <div className="relative w-full sm:w-60">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter projects..."
              aria-label="Filter projects"
              className="w-full min-h-[38px] pl-9 pr-3 py-1.5 text-xs rounded-lg bg-slate-100 dark:bg-black/40 border border-slate-200 dark:border-emerald-500/20 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
            />
          </div>
        </div>

        {/* Interactive Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Project status filter">
          {STATUS_FILTERS.map((status) => {
            const active = filter === status;
            return (
              <button
                key={status}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(status)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 dark:bg-emerald-950/40 text-slate-600 dark:text-emerald-200/75 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {status}
              </button>
            );
          })}
        </div>
      </div>

      {/* Master-Detail Split */}
      <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12">
        {/* List */}
        <div className="md:col-span-5 border-b md:border-b-0 md:border-r border-slate-200 dark:border-emerald-500/15 overflow-y-auto os-scroll p-3 space-y-1.5">
          {filtered.length === 0 ? (
            <p className="p-4 text-xs text-slate-500 dark:text-emerald-200/60">
              No matching projects found. Clear your filter or search query.
            </p>
          ) : (
            filtered.map((project) => {
              const selected = activeProject.id === project.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedId(project.id)}
                  className={`w-full text-left p-3 rounded-xl transition-colors cursor-pointer border ${
                    selected
                      ? 'bg-emerald-500/10 border-emerald-500/35'
                      : 'border-transparent hover:bg-slate-100 dark:hover:bg-emerald-950/30'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-sm text-slate-900 dark:text-white truncate">
                      {project.name}
                    </span>
                    <span className="text-[11px] font-medium text-emerald-700 dark:text-emerald-300 shrink-0">
                      {project.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600 dark:text-emerald-200/70 line-clamp-2">
                    {project.tagline}
                  </p>
                </button>
              );
            })
          )}
        </div>

        {/* Detail Inspector */}
        <div className="md:col-span-7 overflow-y-auto os-scroll p-5 sm:p-6 space-y-5">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-emerald-300/80">
              <span className="font-medium text-emerald-700 dark:text-emerald-400">
                {activeProject.status}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeProject.category}</span>
            </div>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              {activeProject.name}
            </h2>
            <p className="text-sm text-slate-600 dark:text-emerald-100/80 leading-relaxed">
              {activeProject.description}
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-xs font-semibold text-slate-900 dark:text-emerald-100">
              Key Highlights
            </h3>
            <ul className="space-y-1.5 text-sm text-slate-700 dark:text-emerald-100/80">
              {activeProject.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-emerald-500 mt-1 text-xs" aria-hidden="true">
                    •
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-1.5">
            <h3 className="text-xs font-semibold text-slate-900 dark:text-emerald-100">
              Technical Scope
            </h3>
            <p className="text-xs text-slate-600 dark:text-emerald-200/75">
              {activeProject.stack.join(' · ')}
            </p>
          </div>

          {activeProject.editableNote && (
            <p className="text-xs text-slate-500 dark:text-emerald-200/60 pt-2 border-t border-slate-200 dark:border-emerald-500/15">
              {activeProject.editableNote}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            {activeProject.githubUrl && (
              <a
                href={activeProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium transition-colors whitespace-nowrap"
              >
                <GitBranch className="w-3.5 h-3.5" />
                <span>View GitHub Repository</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
            <button
              type="button"
              onClick={() => openApp('contact')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 dark:border-emerald-500/25 hover:bg-slate-100 dark:hover:bg-emerald-500/10 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Discuss a Similar Build</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
