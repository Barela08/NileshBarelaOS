import React, { useMemo, useState } from 'react';
import {
  Folder,
  FileText,
  ExternalLink,
  Search,
  LayoutGrid,
  List,
  Trash2,
  ArrowUpRight,
} from 'lucide-react';
import { VIRTUAL_FILES } from '../data/filesystem';
import { useOS } from '../context/OSContext';
import type { VirtualFile } from '../types/os';

type FolderFilter = 'Desktop' | 'Documents' | 'Projects' | 'HackifyPro' | 'System';

const FOLDERS: FolderFilter[] = ['Desktop', 'Documents', 'Projects', 'HackifyPro', 'System'];

export default function FileExplorerApp() {
  const { openApp, trashItems } = useOS();
  const [activeFolder, setActiveFolder] = useState<FolderFilter>('Desktop');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');
  const [query, setQuery] = useState('');
  const [selectedFile, setSelectedFile] = useState<VirtualFile | null>(null);

  const files = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VIRTUAL_FILES.filter((f) => {
      if (q) {
        return f.name.toLowerCase().includes(q) || f.summary.toLowerCase().includes(q);
      }
      return f.folder === activeFolder;
    });
  }, [activeFolder, query]);

  const launchFile = (file: VirtualFile) => {
    if (file.kind === 'link' && file.url && !file.appId) {
      window.open(file.url, '_blank', 'noopener,noreferrer');
      return;
    }
    if (file.appId) {
      openApp(file.appId, file.url ? { url: file.url } : undefined);
    }
  };

  return (
    <div className="flex flex-col h-full text-slate-800 dark:text-emerald-50">
      {/* Top Toolbar */}
      <div className="px-4 py-3 border-b border-slate-200 dark:border-emerald-500/15 flex flex-wrap items-center justify-between gap-2.5 shrink-0">
        <div className="flex items-center gap-2 text-xs font-mono text-slate-600 dark:text-emerald-300/85">
          <span>~/NileshOS/</span>
          <span className="font-semibold text-slate-900 dark:text-white">
            {query.trim() ? 'Search Results' : activeFolder}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative w-44 sm:w-56">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search files..."
              aria-label="Search files"
              className="w-full min-h-[34px] pl-8 pr-2.5 py-1 text-xs rounded-lg bg-slate-100 dark:bg-black/40 border border-slate-200 dark:border-emerald-500/20 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
            />
          </div>

          <div className="flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-emerald-950/40">
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-label="List view"
              className={`p-1.5 rounded-md cursor-pointer ${
                viewMode === 'list'
                  ? 'bg-white dark:bg-emerald-600 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-500 dark:text-emerald-200/70'
              }`}
            >
              <List className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-label="Grid view"
              className={`p-1.5 rounded-md cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-white dark:bg-emerald-600 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-500 dark:text-emerald-200/70'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Body */}
      <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12">
        {/* Sidebar Locations */}
        <aside className="md:col-span-3 border-b md:border-b-0 md:border-r border-slate-200 dark:border-emerald-500/15 p-2.5 flex md:flex-col gap-1 overflow-x-auto md:overflow-y-auto os-scroll shrink-0">
          {FOLDERS.map((folder) => {
            const active = activeFolder === folder && !query.trim();
            return (
              <button
                key={folder}
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveFolder(folder);
                  setSelectedFile(null);
                }}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                    : 'text-slate-600 dark:text-emerald-200/75 hover:bg-slate-100 dark:hover:bg-emerald-950/35'
                }`}
              >
                <Folder className="w-4 h-4 shrink-0" />
                <span>{folder}</span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => openApp('trash')}
            className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs font-medium text-slate-600 dark:text-emerald-200/75 hover:bg-slate-100 dark:hover:bg-emerald-950/35 transition-colors cursor-pointer whitespace-nowrap md:mt-auto"
          >
            <span className="flex items-center gap-2">
              <Trash2 className="w-4 h-4 shrink-0" />
              <span>Trash</span>
            </span>
            <span className="text-[11px] tabular-nums opacity-70">{trashItems.length}</span>
          </button>
        </aside>

        {/* File Listing */}
        <div className="md:col-span-9 flex flex-col min-h-0">
          <div className="flex-1 overflow-y-auto os-scroll p-3">
            {files.length === 0 ? (
              <p className="p-4 text-xs text-slate-500 dark:text-emerald-200/60">
                No files match "{query}".
              </p>
            ) : viewMode === 'list' ? (
              <div className="divide-y divide-slate-200/70 dark:divide-emerald-500/10">
                {files.map((file) => {
                  const isSel = selectedFile?.id === file.id;
                  return (
                    <div
                      key={file.id}
                      onClick={() => setSelectedFile(file)}
                      onDoubleClick={() => launchFile(file)}
                      className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-colors ${
                        isSel
                          ? 'bg-emerald-500/15'
                          : 'hover:bg-slate-100 dark:hover:bg-emerald-950/30'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        {file.kind === 'link' ? (
                          <ExternalLink className="w-4 h-4 text-cyan-500 shrink-0" />
                        ) : (
                          <FileText className="w-4 h-4 text-emerald-500 shrink-0" />
                        )}
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm font-medium text-slate-900 dark:text-white truncate">
                            {file.name}
                          </p>
                          <p className="text-[11px] text-slate-500 dark:text-emerald-200/65 truncate">
                            {file.summary}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="hidden sm:inline text-[11px] text-slate-500 dark:text-emerald-200/60">
                          {file.sizeLabel}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            launchFile(file);
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-emerald-600/15 hover:bg-emerald-600 text-emerald-700 dark:text-emerald-300 hover:text-white text-[11px] font-medium transition-colors cursor-pointer"
                        >
                          <span>Open</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {files.map((file) => {
                  const isSel = selectedFile?.id === file.id;
                  return (
                    <button
                      key={file.id}
                      type="button"
                      onClick={() => setSelectedFile(file)}
                      onDoubleClick={() => launchFile(file)}
                      className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                        isSel
                          ? 'bg-emerald-500/15 border-emerald-500/40'
                          : 'bg-slate-50 dark:bg-emerald-950/25 border-slate-200 dark:border-emerald-500/15 hover:border-emerald-500/35'
                      }`}
                    >
                      {file.kind === 'link' ? (
                        <ExternalLink className="w-5 h-5 text-cyan-500 mb-2" />
                      ) : (
                        <FileText className="w-5 h-5 text-emerald-500 mb-2" />
                      )}
                      <p className="text-xs font-medium text-slate-900 dark:text-white truncate">
                        {file.name}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-emerald-200/60 mt-0.5">
                        {file.sizeLabel}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Inspector Footer */}
          {selectedFile && (
            <div className="px-4 py-2.5 border-t border-slate-200 dark:border-emerald-500/15 bg-slate-50 dark:bg-emerald-950/30 flex items-center justify-between gap-3 shrink-0">
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-900 dark:text-white truncate">
                  {selectedFile.name} · {selectedFile.modifiedLabel}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-emerald-200/65 truncate">
                  {selectedFile.summary}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {selectedFile.url && (
                  <a
                    href={selectedFile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-lg border border-cyan-500/30 text-cyan-700 dark:text-cyan-300 text-xs font-medium hover:bg-cyan-500/10"
                  >
                    Visit URL
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => launchFile(selectedFile)}
                  className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium cursor-pointer"
                >
                  Launch
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
