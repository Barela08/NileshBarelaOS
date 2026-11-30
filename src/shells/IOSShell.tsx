import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  Search,
  Wifi,
  Lock,
  Grid,
  X,
} from 'lucide-react';
import { APP_LIST, APP_REGISTRY } from '../data/apps';
import { PERSONAL_PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { useOS } from '../context/OSContext';
import type { AppId } from '../types/os';
import { WallpaperLayer } from '../components/WallpaperLayer';
import { AppIcon } from '../components/AppIcon';
import { AppContentRenderer } from '../components/AppContentRenderer';

const HOME_APPS: AppId[] = [
  'about',
  'projects',
  'hackifypro',
  'skills',
  'resume',
  'terminal',
  'explorer',
  'gallery',
  'settings',
  'theme',
  'sysinfo',
  'trash',
];

const IOS_DOCK: AppId[] = ['about', 'projects', 'hackifypro', 'contact'];

export const IOSShell: React.FC = () => {
  const { preferences, lockOS, effectiveMotionDuration } = useOS();
  const [activeApp, setActiveApp] = useState<AppId | null>(null);
  const [page, setPage] = useState<'home' | 'library'>('home');
  const [libraryQuery, setLibraryQuery] = useState('');
  const [longPressApp, setLongPressApp] = useState<AppId | null>(null);
  const [now, setNow] = useState(() => new Date());
  const pressTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const startLongPress = (appId: AppId) => {
    if (pressTimerRef.current) window.clearTimeout(pressTimerRef.current);
    pressTimerRef.current = window.setTimeout(() => {
      setLongPressApp(appId);
    }, 480);
  };

  const cancelLongPress = () => {
    if (pressTimerRef.current) {
      window.clearTimeout(pressTimerRef.current);
      pressTimerRef.current = null;
    }
  };

  const filteredLibrary = APP_LIST.filter(
    (a) =>
      !libraryQuery.trim() ||
      a.title.toLowerCase().includes(libraryQuery.trim().toLowerCase())
  );

  return (
    <div className="fixed inset-0 h-[100dvh] flex flex-col overflow-hidden select-none pt-safe pb-safe pl-safe pr-safe">
      <WallpaperLayer wallpaperId={preferences.mobileWallpaper} mode={preferences.mode} />

      {/* iOS Top Status Bar & Dynamic Island */}
      <header className="relative z-30 px-5 pt-2 pb-1.5 flex items-center justify-between text-xs font-semibold text-white shrink-0">
        <span className="tabular-nums drop-shadow">
          {now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>

        {/* Dynamic Island Pill */}
        <button
          type="button"
          onClick={() => setActiveApp((prev) => (prev ? null : 'about'))}
          className="px-3.5 py-1 rounded-full bg-black/90 border border-white/15 flex items-center gap-2 text-[11px] text-white shadow-md cursor-pointer"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span className="truncate max-w-[130px]">
            {activeApp ? APP_REGISTRY[activeApp].shortTitle : 'NILESH OS'}
          </span>
        </button>

        <div className="flex items-center gap-1.5 drop-shadow">
          {/* iOS Cellular Signal Bars */}
          <svg viewBox="0 0 18 12" className="w-4 h-3 fill-white" aria-hidden="true">
            <rect x="0" y="8" width="3" height="4" rx="0.8" />
            <rect x="4.5" y="5.5" width="3" height="6.5" rx="0.8" />
            <rect x="9" y="3" width="3" height="9" rx="0.8" />
            <rect x="13.5" y="0.5" width="3" height="11.5" rx="0.8" opacity="0.45" />
          </svg>
          <Wifi className="w-3.5 h-3.5" />
          {/* iOS Battery Capsule */}
          <div className="flex items-center gap-0.5" aria-hidden="true">
            <div className="w-6 h-3 rounded-[3.5px] border border-white/60 p-[1.5px] flex items-center">
              <div className="h-full w-4/5 rounded-[1.5px] bg-white" />
            </div>
            <div className="w-0.5 h-1.5 rounded-r bg-white/60" />
          </div>
        </div>
      </header>

      {/* Main iOS Home Screen / App Library */}
      <main className="relative z-10 flex-1 overflow-y-auto os-scroll px-4 pt-3 pb-24">
        {page === 'home' ? (
          <div className="max-w-md mx-auto space-y-5">
            {/* Widgets Row */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setActiveApp('about')}
                className="p-3.5 rounded-3xl bg-black/45 backdrop-blur-xl border border-white/15 text-left text-white space-y-1.5 cursor-pointer active:scale-[0.98] transition-transform"
              >
                <p className="text-[10px] font-medium text-emerald-300">Developer</p>
                <p className="text-sm font-semibold leading-tight">{PERSONAL_PROFILE.name}</p>
                <p className="text-[11px] text-white/75 line-clamp-2">
                  Founder · HackifyPro
                </p>
              </button>

              <button
                type="button"
                onClick={() => setActiveApp('projects')}
                className="p-3.5 rounded-3xl bg-black/45 backdrop-blur-xl border border-white/15 text-left text-white space-y-1.5 cursor-pointer active:scale-[0.98] transition-transform"
              >
                <p className="text-[10px] font-medium text-cyan-300">Project Explorer</p>
                <p className="text-xl font-bold tabular-nums leading-tight">{PROJECTS.length}</p>
                <p className="text-[11px] text-white/75">Repositories & Builds</p>
              </button>
            </div>

            {/* App Grid */}
            <div className="grid grid-cols-4 gap-y-4 gap-x-2">
              {HOME_APPS.map((appId) => {
                const def = APP_REGISTRY[appId];
                return (
                  <button
                    key={appId}
                    type="button"
                    onClick={() => setActiveApp(appId)}
                    onPointerDown={() => startLongPress(appId)}
                    onPointerUp={cancelLongPress}
                    onPointerLeave={cancelLongPress}
                    className="flex flex-col items-center gap-1.5 min-h-[64px] cursor-pointer active:scale-95 transition-transform"
                  >
                    <AppIcon appId={appId} size="lg" variant="ios" />
                    <span className="text-[11px] font-medium text-white drop-shadow text-center leading-tight line-clamp-1">
                      {def.shortTitle}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Page Indicator & App Library Trigger */}
            <div className="flex items-center justify-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setPage('home')}
                className="px-2.5 py-1 rounded-full bg-white/25 text-white text-[10px] font-medium cursor-pointer"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => setPage('library')}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/35 text-white/80 text-[10px] font-medium cursor-pointer"
              >
                <Grid className="w-3 h-3" />
                <span>App Library</span>
              </button>
              <button
                type="button"
                onClick={lockOS}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/35 text-white/80 text-[10px] font-medium cursor-pointer"
              >
                <Lock className="w-3 h-3" />
                <span>Lock</span>
              </button>
            </div>
          </div>
        ) : (
          /* iOS App Library */
          <div className="max-w-md mx-auto space-y-4">
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-white/60" />
                <input
                  type="search"
                  value={libraryQuery}
                  onChange={(e) => setLibraryQuery(e.target.value)}
                  placeholder="App Library"
                  className="w-full min-h-[40px] pl-9 pr-3 rounded-2xl bg-black/45 backdrop-blur-xl border border-white/15 text-xs text-white placeholder:text-white/55 focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={() => setPage('home')}
                className="px-3 py-2 rounded-xl bg-white/15 text-white text-xs font-medium cursor-pointer"
              >
                Done
              </button>
            </div>

            <div className="grid grid-cols-4 gap-3 p-4 rounded-3xl bg-black/45 backdrop-blur-xl border border-white/15">
              {filteredLibrary.map((app) => (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => setActiveApp(app.id)}
                  className="flex flex-col items-center gap-1.5 cursor-pointer active:scale-95 transition-transform"
                >
                  <AppIcon appId={app.id} size="md" variant="ios" />
                  <span className="text-[11px] text-white text-center line-clamp-1">
                    {app.shortTitle}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Bottom Frosted iOS Dock */}
      {!activeApp && (
        <nav
          aria-label="iOS Dock"
          className="fixed bottom-4 left-4 right-4 max-w-md mx-auto z-20 px-4 py-2.5 rounded-[28px] bg-black/45 backdrop-blur-2xl border border-white/15 grid grid-cols-4 gap-2"
        >
          {IOS_DOCK.map((appId) => (
            <button
              key={appId}
              type="button"
              onClick={() => setActiveApp(appId)}
              aria-label={APP_REGISTRY[appId].title}
              className="flex flex-col items-center justify-center min-h-[48px] cursor-pointer active:scale-90 transition-transform"
            >
              <AppIcon appId={appId} size="lg" variant="ios" />
            </button>
          ))}
        </nav>
      )}

      {/* Long-Press Quick Action Sheet */}
      {longPressApp && (
        <div
          onClick={() => setLongPressApp(null)}
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-md flex items-center justify-center p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xs rounded-3xl bg-[#0a1712] border border-emerald-500/25 p-5 space-y-4 text-white"
          >
            <div className="flex items-center gap-3">
              <AppIcon appId={longPressApp} size="md" variant="ios" />
              <div>
                <p className="text-sm font-semibold">{APP_REGISTRY[longPressApp].title}</p>
                <p className="text-xs text-emerald-200/70">
                  {APP_REGISTRY[longPressApp].description}
                </p>
              </div>
            </div>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => {
                  setActiveApp(longPressApp);
                  setLongPressApp(null);
                }}
                className="w-full py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-medium cursor-pointer"
              >
                Open Application
              </button>
              <button
                type="button"
                onClick={() => setLongPressApp(null)}
                className="w-full py-2.5 rounded-xl bg-white/10 text-white text-xs font-medium cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Full-Screen iOS App View */}
      <AnimatePresence>
        {activeApp && (
          <motion.section
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 36, scale: 0.96 }}
            transition={{ duration: effectiveMotionDuration }}
            className="fixed inset-0 z-40 flex flex-col bg-white dark:bg-[#050d0a] pt-safe pb-safe"
          >
            <header className="h-12 px-3 border-b border-slate-200 dark:border-emerald-500/20 flex items-center justify-between shrink-0 bg-white/90 dark:bg-[#06100c]/90 backdrop-blur-xl">
              <button
                type="button"
                onClick={() => setActiveApp(null)}
                className="inline-flex items-center gap-1 min-h-[44px] px-2 text-xs font-medium text-emerald-600 dark:text-emerald-400 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Home</span>
              </button>
              <span className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                {APP_REGISTRY[activeApp].title}
              </span>
              <button
                type="button"
                onClick={() => setActiveApp(null)}
                aria-label="Close app"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-500 dark:text-emerald-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </header>

            <div className="flex-1 min-h-0 overflow-y-auto os-scroll">
              <AppContentRenderer appId={activeApp} />
            </div>

            {/* Bottom Home Indicator Bar */}
            <div className="py-2 flex justify-center shrink-0 bg-white dark:bg-[#050d0a]">
              <button
                type="button"
                onClick={() => setActiveApp(null)}
                aria-label="Return to Home Screen"
                className="w-32 h-1.5 rounded-full bg-slate-300 dark:bg-emerald-400/50 cursor-pointer"
              />
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
};
