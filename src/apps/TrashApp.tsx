import React, { useState } from 'react';
import { RotateCcw, Trash2, FileText } from 'lucide-react';
import { useOS } from '../context/OSContext';
import type { TrashItem } from '../types/os';

export default function TrashApp() {
  const { trashItems, restoreTrashItem, emptyTrash, resetTrash, addNotification } = useOS();
  const [selected, setSelected] = useState<TrashItem | null>(null);

  return (
    <div className="flex flex-col h-full text-slate-800 dark:text-emerald-50">
      <div className="px-5 py-3.5 border-b border-slate-200 dark:border-emerald-500/15 flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div>
          <h1 className="text-base font-semibold text-slate-900 dark:text-white">
            Trash / Recycle Bin
          </h1>
          <p className="text-xs text-slate-500 dark:text-emerald-200/65">
            {trashItems.length} archived {trashItems.length === 1 ? 'item' : 'items'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={resetTrash}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-emerald-500/20 text-xs font-medium hover:bg-slate-100 dark:hover:bg-emerald-500/10 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reload Sample Items</span>
          </button>
          <button
            type="button"
            disabled={trashItems.length === 0}
            onClick={() => {
              emptyTrash();
              setSelected(null);
              addNotification('Trash Emptied', 'All archived draft items were cleared.', 'trash');
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600/90 hover:bg-rose-500 disabled:opacity-40 text-white text-xs font-medium cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Empty Trash</span>
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto os-scroll p-4 space-y-2.5">
        {trashItems.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-2">
            <Trash2 className="w-10 h-10 text-slate-400 dark:text-emerald-500/40" />
            <p className="text-sm font-medium text-slate-700 dark:text-emerald-100">
              Recycle Bin is empty
            </p>
            <p className="text-xs text-slate-500 dark:text-emerald-200/60">
              Use "Reload Sample Items" above if you want to inspect archived drafts again.
            </p>
          </div>
        ) : (
          trashItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelected(item)}
              className={`p-3.5 rounded-xl border transition-colors cursor-pointer ${
                selected?.id === item.id
                  ? 'bg-emerald-500/10 border-emerald-500/35'
                  : 'bg-slate-50 dark:bg-emerald-950/30 border-slate-200 dark:border-emerald-500/15'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <FileText className="w-4 h-4 text-slate-400 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-medium text-slate-900 dark:text-white truncate">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-emerald-200/65">
                      {item.kind} · From {item.originalFolder} · {item.sizeLabel}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    restoreTrashItem(item.id);
                    if (selected?.id === item.id) setSelected(null);
                    addNotification('Restored Item', `${item.name} restored from Trash.`, 'trash');
                  }}
                  className="px-3 py-1.5 rounded-lg border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/15 text-xs font-medium cursor-pointer"
                >
                  Restore
                </button>
              </div>
              {selected?.id === item.id && (
                <p className="mt-2.5 pt-2.5 border-t border-slate-200 dark:border-emerald-500/15 text-xs text-slate-600 dark:text-emerald-100/80">
                  {item.contentPreview}
                </p>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
