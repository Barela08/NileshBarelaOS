import React, { Suspense } from 'react';
import { LAZY_APPS } from '../data/apps';
import type { AppId } from '../types/os';

interface AppContentRendererProps {
  appId: AppId;
}

const AppSkeleton: React.FC = () => (
  <div className="p-6 space-y-4 animate-pulse">
    <div className="h-6 w-48 rounded-lg bg-slate-200 dark:bg-emerald-900/40" />
    <div className="h-4 w-72 rounded bg-slate-200/80 dark:bg-emerald-900/30" />
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
      <div className="h-28 rounded-xl bg-slate-200/70 dark:bg-emerald-900/25" />
      <div className="h-28 rounded-xl bg-slate-200/70 dark:bg-emerald-900/25" />
    </div>
  </div>
);

export const AppContentRenderer: React.FC<AppContentRendererProps> = ({ appId }) => {
  const Component = LAZY_APPS[appId];
  if (!Component) {
    return (
      <div className="p-6 text-sm text-slate-600 dark:text-emerald-200">
        Application module not found.
      </div>
    );
  }
  return (
    <Suspense fallback={<AppSkeleton />}>
      <Component />
    </Suspense>
  );
}
