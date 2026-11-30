import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  Battery,
  ChevronLeft,
  Circle,
  Lock,
  Maximize2,
  Minimize2,
  Moon,
  Search,
  Square,
  Sun,
  Wifi,
  X,
} from 'lucide-react';
import { APP_LIST, APP_REGISTRY } from '../data/apps';
import { HACKIFYPRO_PROFILE, PERSONAL_PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { useOS } from '../context/OSContext';
import type { AppId } from '../types/os';
import { WallpaperLayer } from '../components/WallpaperLayer';
import { AppIcon } from '../components/AppIcon';
import { AppContentRenderer } from '../components/AppContentRenderer';

const TABLET_DOCK: AppId[] = [
  'about',
  'projects',
  'hackifypro',
  'explorer',
  'terminal',
  'browser',
  'contact',
  'settings',
];

export const TabletShell: React.FC = () => {
  const {
    platform,
    preferences,
    updatePreferences,
    lockOS,
    effectiveMotionDuration,
  } = useOS();

  const [activeApp, setActiveApp] = useState<AppId | null>(null);
  const [recentApps, setRecentApps] = useState<AppId[]>(['about', 'projects']);
  const [sheetFullscreen, setSheetFullscreen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const isIPad = platform.tabletBrand === 'ipad';
  const iconVariant = isIPad ? 'tablet' : 'android';

  const openTabletApp = (appId: AppId) => {
    setActiveApp(appId);
    setRecentApps((prev) => [appId, ...prev.filter((x) => x !== appId)].slice(0, 4));
  };

  const filteredApps = APP_LIST.filter(
    (a) =>
      !searchQuery.trim() ||
      a.title.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  return (
    <div className="fixed inset-0 h-[100dvh] flex flex-col overflow-hidden select-none pt-safe pb-safe pl-safe pr-safe">
      <WallpaperLayer wallpaperId={preferences.desktopWallpaper} mode={preferences.mode} />

      {/* Tablet Status Bar */}
      <header className="relative z-30 h-8 px-5 flex items-center justify-between text-xs font-medium text-white bg-black/25 backdrop-blur-md shrink-0">
        <div className="flex items-center gap-3 tabular-nums">
          <span>{now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
          <span className="opacity-75 hidden sm:inline">
            {now.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' })}
          </span>
        </div>

        <span className="text-[11px] font-medium opacity-90">
          {isIPad ? 'NILESH OS · iPad' : 'NILESH OS · Tablet'}
        </span>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() =>
              updatePreferences({ mode: preferences.mode === 'dark' ? 'light' : 'dark' })
            }
            aria-label="Toggle Dark/Light Mode"
            className="p-1 rounded hover:bg-white/15 cursor-pointer"
          >
            {preferences.mode === 'dark' ? (
              <Moon className="w-3.5 h-3.5" />
            ) : (
              <Sun className="w-3.5 h-3.5" />
            )}
          </button>
          <Wifi className="w-3.5 h-3.5" />
          <Battery className="w-4 h-4" />
        </div>
      </header>

      {/* Tablet Home Workspace */}
      <main className="relative z-10 flex-1 overflow-y-auto os-scroll px-6 sm:px-10 pt-6 pb-28">
        <div className="max-w-5xl mx-auto space-y-7">
          {/* Top Adaptive Row: Widgets + Quick Search */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
            <button
              type="button"
              onClick={() => openTabletApp('about')}
              className="md:col-span-5 p-5 rounded-3xl bg-black/45 backdrop-blur-xl border border-white/12 text-left text-white flex flex-col justify-between cursor-pointer active:scale-[0.99] transition-transform"
            >
              <div>
                <p className="text-xs text-emerald-300 font-medium">Developer & Founder</p>
                <h1 className="text-xl font-semibold mt-1">{PERSONAL_PROFILE.name}</h1>
                <p className="text-xs text-white/75 mt-1">{PERSONAL_PROFILE.role}</p>
              </div>
              <p className="text-[11px] text-white/60 mt-4">
                {PERSONAL_PROFILE.languages.join(' · ')}
              </p>
            </button>

            <button
              type="button"
              onClick={() => openTabletApp('hackifypro')}
              className="md:col-span-4 p-5 rounded-3xl bg-black/45 backdrop-blur-xl border border-white/12 text-left text-white flex flex-col justify-between cursor-pointer active:scale-[0.99] transition-transform"
            >
              <div>
                <p className="text-xs text-cyan-300 font-medium">Software Studio</p>
                <h2 className="text-lg font-semibold mt-1">{HACKIFYPRO_PROFILE.brand}</h2>
                <p className="text-xs text-white/75 mt-1 line-clamp-2">
                  Websites, Android & web apps, ERP/CRM, automation
                </p>
              </div>
              <p className="text-[11px] text-white/60 mt-4 tabular-nums">
                {HACKIFYPRO_PROFILE.phoneDisplay}
              </p>
            </button>

            <button
              type="button"
              onClick={() => openTabletApp('projects')}
              className="md:col-span-3 p-5 rounded-3xl bg-black/45 backdrop-blur-xl border border-white/12 text-left text-white flex flex-col justify-between cursor-pointer active:scale-[0.99] transition-transform"
            >
              <div>
                <p className="text-xs text-emerald-300 font-medium">Projects</p>
                <p className="text-3xl font-bold tabular-nums mt-1">{PROJECTS.length}</p>
              </div>
              <p className="text-xs text-white/75 mt-3">
                Repos, prototypes & experiments
              </p>
            </button>
          </div>

          {/* Search Bar */}
          <div className="max-w-md">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-white/60" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tablet apps..."
                aria-label="Search tablet apps"
                className="w-full min-h-[44px] pl-10 pr-4 rounded-2xl bg-black/40 backdrop-blur-xl border border-white/15 text-xs text-white placeholder:text-white/55 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
              />
            </div>
          </div>

          {/* Multi-Column Tablet App Grid */}
          <div className="grid grid-cols-4 sm:grid-cols-5 lg:grid-cols-7 gap-y-6 gap-x-4">
            {filteredApps.map((app) => (
              <button
                key={app.id}
                type="button"
                onClick={() => openTabletApp(app.id)}
                className="os-touch-item flex flex-col items-center gap-2 min-h-[82px] cursor-pointer active:scale-95 transition-transform"
              >
                <AppIcon appId={app.id} size="xl" variant={iconVariant} />
                <span className="text-xs font-medium text-white drop-shadow text-center line-clamp-1">
                  {app.shortTitle}
                </span>
              </button>
            ))}
          </div>
        </div>
      </main>

      {/* Tablet Application Stage (Floating Sheet or Fullscreen) */}
      <AnimatePresence>
        {activeApp && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: effectiveMotionDuration }}
            className={`fixed inset-x-0 top-8 ${
              isIPad ? 'bottom-0' : 'bottom-12'
            } z-40 flex items-center justify-center ${
              sheetFullscreen ? 'p-0' : 'p-4 sm:p-6 bg-black/35 backdrop-blur-sm'
            }`}
            onClick={() => !sheetFullscreen && setActiveApp(null)}
          >
            <section
              onClick={(e) => e.stopPropagation()}
              className={`w-full h-full flex flex-col overflow-hidden bg-white dark:bg-[#08120e] border border-slate-200 dark:border-white/12 shadow-2xl ${
                sheetFullscreen ? 'rounded-none' : 'max-w-4xl max-h-[88vh] rounded-3xl'
              }`}
            >
              <header className="h-12 px-4 border-b border-slate-200 dark:border-white/10 flex items-center justify-between shrink-0 bg-slate-50/90 dark:bg-[#0b1612]">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveApp(null)}
                    className="inline-flex items-center gap-1 min-h-[40px] px-2 text-xs font-medium text-emerald-600 dark:text-emerald-400 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Home</span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <AppIcon appId={activeApp} size="xs" variant={iconVariant} />
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">
                    {APP_REGISTRY[activeApp].title}
                  </span>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setSheetFullscreen((p) => !p)}
                    aria-label={sheetFullscreen ? 'Exit full screen' : 'Full screen'}
                    className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-slate-500 dark:text-slate-300 hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
                  >
                    {sheetFullscreen ? (
                      <Minimize2 className="w-4 h-4" />
                    ) : (
                      <Maximize2 className="w-4 h-4" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveApp(null)}
                    aria-label="Close app"
                    className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-slate-500 dark:text-slate-300 hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </header>

              <div className="flex-1 min-h-0 overflow-y-auto os-scroll">
                <AppContentRenderer appId={activeApp} />
              </div>
            </section>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Dock (iPadOS style) or Taskbar + Nav (Android Tablet style) */}
      {isIPad ? (
        !activeApp && (
          <nav
            aria-label="iPad Dock"
            className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 px-4 py-2.5 rounded-[28px] bg-black/45 backdrop-blur-2xl border border-white/15 flex items-center gap-3 max-w-[calc(100vw-32px)] overflow-x-auto os-scroll"
          >
            {TABLET_DOCK.map((appId) => (
              <button
                key={appId}
                type="button"
                onClick={() => openTabletApp(appId)}
                aria-label={APP_REGISTRY[appId].title}
                className="min-w-[48px] min-h-[48px] flex items-center justify-center cursor-pointer active:scale-90 transition-transform shrink-0"
              >
                <AppIcon appId={appId} size="lg" variant="tablet" />
              </button>
            ))}
            <div className="w-px h-9 bg-white/20 mx-1 shrink-0" />
            {recentApps.slice(0, 2).map((appId) => (
              <button
                key={`recent-${appId}`}
                type="button"
                onClick={() => openTabletApp(appId)}
                aria-label={`Recent: ${APP_REGISTRY[appId].title}`}
                className="min-w-[48px] min-h-[48px] flex items-center justify-center cursor-pointer active:scale-90 transition-transform opacity-90 shrink-0"
              >
                <AppIcon appId={appId} size="lg" variant="tablet" />
              </button>
            ))}
            <button
              type="button"
              onClick={lockOS}
              aria-label="Lock screen"
              className="w-11 h-11 rounded-2xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer shrink-0"
            >
              <Lock className="w-4 h-4" />
            </button>
          </nav>
        )
      ) : (
        <nav
          aria-label="Android Tablet Navigation"
          className="fixed bottom-0 left-0 right-0 h-12 z-50 px-6 bg-black/80 backdrop-blur-xl border-t border-white/12 flex items-center justify-between text-white"
        >
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveApp(null)}
              aria-label="Back"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-white/10 cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setActiveApp(null)}
              aria-label="Home"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-white/10 cursor-pointer"
            >
              <Circle className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setSheetFullscreen((p) => !p)}
              aria-label="Toggle layout"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-white/10 cursor-pointer"
            >
              <Square className="w-4 h-4" />
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-2">
            {TABLET_DOCK.slice(0, 6).map((appId) => (
              <button
                key={appId}
                type="button"
                onClick={() => openTabletApp(appId)}
                aria-label={APP_REGISTRY[appId].title}
                className="p-1.5 rounded-full hover:bg-white/10 cursor-pointer"
              >
                <AppIcon appId={appId} size="sm" variant="android" />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={lockOS}
            aria-label="Lock Screen"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-white/10 cursor-pointer"
          >
            <Lock className="w-4 h-4" />
          </button>
        </nav>
      )}
    </div>
  );
};
