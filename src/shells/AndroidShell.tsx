import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  Circle,
  Square,
  Search,
  Wifi,
  Battery,
  Moon,
  Sun,
  Volume2,
  VolumeX,
  Lock,
  ChevronUp,
  X,
} from 'lucide-react';
import { APP_LIST, APP_REGISTRY } from '../data/apps';
import { PERSONAL_PROFILE } from '../data/profile';
import { useOS } from '../context/OSContext';
import type { AppId } from '../types/os';
import { WallpaperLayer } from '../components/WallpaperLayer';
import { AppIcon } from '../components/AppIcon';
import { AppContentRenderer } from '../components/AppContentRenderer';

const HOME_APPS: AppId[] = ['about', 'projects', 'hackifypro', 'skills', 'terminal', 'explorer', 'browser', 'settings'];
const DOCK_APPS: AppId[] = ['about', 'projects', 'hackifypro', 'contact'];

export const AndroidShell: React.FC = () => {
  const {
    preferences,
    updatePreferences,
    notifications,
    dismissNotification,
    lockOS,
    effectiveMotionDuration,
  } = useOS();

  const [activeApp, setActiveApp] = useState<AppId | null>(null);
  const [recentApps, setRecentApps] = useState<AppId[]>(['about', 'projects']);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [shadeOpen, setShadeOpen] = useState(false);
  const [recentsOpen, setRecentsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const launchApp = (appId: AppId) => {
    setActiveApp(appId);
    setDrawerOpen(false);
    setShadeOpen(false);
    setRecentsOpen(false);
    setRecentApps((prev) => [appId, ...prev.filter((id) => id !== appId)].slice(0, 8));
  };

  const handleBack = () => {
    if (shadeOpen) {
      setShadeOpen(false);
    } else if (recentsOpen) {
      setRecentsOpen(false);
    } else if (drawerOpen) {
      setDrawerOpen(false);
    } else if (activeApp) {
      setActiveApp(null);
    }
  };

  const filteredApps = APP_LIST.filter(
    (a) => !query.trim() || a.title.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div className="fixed inset-0 h-[100dvh] flex flex-col overflow-hidden select-none pt-safe pb-safe pl-safe pr-safe">
      <WallpaperLayer wallpaperId={preferences.mobileWallpaper} mode={preferences.mode} />

      {/* Android Status Bar (tap to open Notification Shade) */}
      <header
        onClick={() => setShadeOpen((p) => !p)}
        className="relative z-40 h-8 px-4 flex items-center justify-between text-xs font-medium text-white bg-black/30 backdrop-blur-md cursor-pointer shrink-0"
      >
        <span className="tabular-nums">
          {now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>
        <span className="text-[11px] text-emerald-300 font-medium">
          {activeApp ? APP_REGISTRY[activeApp].shortTitle : 'NILESH OS · Android'}
        </span>
        <div className="flex items-center gap-2">
          <Wifi className="w-3.5 h-3.5" />
          <Battery className="w-4 h-4" />
        </div>
      </header>

      {/* Android Home Screen */}
      <main className="relative z-10 flex-1 overflow-y-auto os-scroll px-4 pt-4 pb-20">
        <div className="max-w-md mx-auto space-y-5">
          {/* Material Clock & At-a-Glance Widget */}
          <div className="p-4 rounded-3xl bg-black/45 backdrop-blur-xl border border-white/15 text-white space-y-1">
            <p className="text-xs text-emerald-300 font-medium">
              {now.toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' })}
            </p>
            <div className="font-display text-4xl font-semibold tabular-nums">
              {now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
            <p className="text-xs text-white/80">
              {PERSONAL_PROFILE.name} · Founder of HackifyPro
            </p>
          </div>

          {/* Search Pill Trigger */}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="w-full min-h-[46px] px-4 rounded-full bg-black/45 backdrop-blur-xl border border-white/15 flex items-center gap-3 text-xs text-white/80 cursor-pointer"
          >
            <Search className="w-4 h-4 text-emerald-400" />
            <span>Search apps, projects, or tools...</span>
          </button>

          {/* Home Grid */}
          <div className="grid grid-cols-4 gap-y-4 gap-x-2">
            {HOME_APPS.map((appId) => (
              <button
                key={appId}
                type="button"
                onClick={() => launchApp(appId)}
                className="flex flex-col items-center gap-1.5 min-h-[64px] cursor-pointer active:scale-95 transition-transform"
              >
                <AppIcon appId={appId} size="lg" variant="android" />
                <span className="text-[11px] text-white font-medium drop-shadow text-center line-clamp-1">
                  {APP_REGISTRY[appId].shortTitle}
                </span>
              </button>
            ))}
          </div>

          {/* App Drawer Button */}
          <div className="flex justify-center pt-1">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-black/45 border border-white/15 text-xs text-white font-medium cursor-pointer"
            >
              <ChevronUp className="w-4 h-4" />
              <span>All Apps</span>
            </button>
          </div>

          {/* Bottom Dock Row */}
          <div className="grid grid-cols-4 gap-2 pt-2">
            {DOCK_APPS.map((appId) => (
              <button
                key={appId}
                type="button"
                onClick={() => launchApp(appId)}
                className="flex flex-col items-center gap-1 min-h-[56px] cursor-pointer active:scale-95 transition-transform"
              >
                <AppIcon appId={appId} size="lg" variant="android" />
              </button>
            ))}
          </div>
        </div>
      </main>

      {/* Full-Screen Active App */}
      <AnimatePresence>
        {activeApp && !recentsOpen && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: effectiveMotionDuration }}
            className="fixed inset-x-0 top-8 bottom-12 z-30 flex flex-col bg-white dark:bg-[#050d0a] overflow-hidden"
          >
            <div className="h-11 px-4 border-b border-slate-200 dark:border-emerald-500/20 flex items-center justify-between shrink-0 bg-slate-50/90 dark:bg-[#07120d]/95">
              <span className="text-sm font-semibold text-slate-900 dark:text-white">
                {APP_REGISTRY[activeApp].title}
              </span>
              <button
                type="button"
                onClick={() => setActiveApp(null)}
                aria-label="Close app"
                className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 text-slate-500 dark:text-emerald-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 min-h-0 overflow-y-auto os-scroll">
              <AppContentRenderer appId={activeApp} />
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Notification Shade & Quick Settings */}
      <AnimatePresence>
        {shadeOpen && (
          <motion.aside
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: effectiveMotionDuration }}
            className="fixed inset-x-0 top-8 bottom-12 z-40 bg-[#06100c]/95 backdrop-blur-2xl text-white p-4 overflow-y-auto os-scroll space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-emerald-300">Quick Settings</span>
              <button
                type="button"
                onClick={() => setShadeOpen(false)}
                className="text-xs text-white/75 px-2 py-1 cursor-pointer"
              >
                Close
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() =>
                  updatePreferences({ mode: preferences.mode === 'dark' ? 'light' : 'dark' })
                }
                className="p-3 rounded-2xl bg-emerald-600/25 border border-emerald-500/35 flex items-center gap-2.5 text-xs font-medium cursor-pointer"
              >
                {preferences.mode === 'dark' ? (
                  <Moon className="w-4 h-4 text-emerald-300" />
                ) : (
                  <Sun className="w-4 h-4 text-amber-300" />
                )}
                <span>{preferences.mode === 'dark' ? 'Dark Theme' : 'Light Theme'}</span>
              </button>

              <button
                type="button"
                onClick={() => updatePreferences({ soundEnabled: !preferences.soundEnabled })}
                className="p-3 rounded-2xl bg-white/10 border border-white/15 flex items-center gap-2.5 text-xs font-medium cursor-pointer"
              >
                {preferences.soundEnabled ? (
                  <Volume2 className="w-4 h-4 text-emerald-300" />
                ) : (
                  <VolumeX className="w-4 h-4 opacity-70" />
                )}
                <span>{preferences.soundEnabled ? 'Sound On' : 'Sound Off'}</span>
              </button>

              <button
                type="button"
                onClick={() => launchApp('settings')}
                className="p-3 rounded-2xl bg-white/10 border border-white/15 text-left text-xs font-medium cursor-pointer"
              >
                OS Settings
              </button>

              <button
                type="button"
                onClick={() => {
                  setShadeOpen(false);
                  lockOS();
                }}
                className="p-3 rounded-2xl bg-white/10 border border-white/15 flex items-center gap-2 text-xs font-medium cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Lock Screen</span>
              </button>
            </div>

            <div className="space-y-2 pt-2 border-t border-white/10">
              <p className="text-xs font-semibold text-white/80">Notifications</p>
              {notifications.map((n) => (
                <div
                  key={n.id}
                  className="p-3 rounded-2xl bg-white/10 border border-white/10 relative"
                >
                  <p className="text-xs font-semibold pr-5">{n.title}</p>
                  <p className="text-[11px] text-white/75 mt-0.5">{n.body}</p>
                  <button
                    type="button"
                    onClick={() => dismissNotification(n.id)}
                    className="absolute top-2.5 right-2.5 p-1 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* App Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.section
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: effectiveMotionDuration }}
            className="fixed inset-x-0 top-8 bottom-12 z-40 bg-[#050d0a]/95 backdrop-blur-2xl text-white p-4 flex flex-col"
          >
            <div className="flex items-center gap-2 mb-4 shrink-0">
              <div className="relative flex-1">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-emerald-300/70" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search installed apps..."
                  className="w-full min-h-[42px] pl-9 pr-3 rounded-full bg-white/10 border border-white/15 text-xs text-white placeholder:text-white/50 focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="px-3 py-2 text-xs text-emerald-300 cursor-pointer"
              >
                Close
              </button>
            </div>

            <div className="flex-1 overflow-y-auto os-scroll grid grid-cols-4 gap-y-5 gap-x-2 content-start">
              {filteredApps.map((app) => (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => launchApp(app.id)}
                  className="flex flex-col items-center gap-1.5 cursor-pointer"
                >
                  <AppIcon appId={app.id} size="lg" variant="android" />
                  <span className="text-[11px] text-center line-clamp-1">{app.shortTitle}</span>
                </button>
              ))}
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Recents Task Switcher */}
      <AnimatePresence>
        {recentsOpen && (
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: effectiveMotionDuration }}
            className="fixed inset-x-0 top-8 bottom-12 z-40 bg-black/80 backdrop-blur-xl text-white p-4 overflow-y-auto os-scroll space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-emerald-300">Recent Apps</span>
              <button
                type="button"
                onClick={() => setRecentsOpen(false)}
                className="text-xs text-white/75 cursor-pointer"
              >
                Close
              </button>
            </div>
            {recentApps.map((id) => (
              <div
                key={id}
                onClick={() => launchApp(id)}
                className="p-4 rounded-2xl bg-[#0a1812] border border-emerald-500/25 flex items-center justify-between cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <AppIcon appId={id} size="md" variant="android" />
                  <div>
                    <p className="text-sm font-semibold">{APP_REGISTRY[id].title}</p>
                    <p className="text-xs text-emerald-200/70">{APP_REGISTRY[id].description}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setRecentApps((prev) => prev.filter((x) => x !== id));
                    if (activeApp === id) setActiveApp(null);
                  }}
                  aria-label="Dismiss recent app"
                  className="p-2 rounded-full hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </motion.section>
        )}
      </AnimatePresence>

      {/* Android Bottom 3-Button Navigation Bar */}
      <nav
        aria-label="Android System Navigation"
        className="fixed bottom-0 left-0 right-0 h-12 z-50 bg-black/85 backdrop-blur-xl border-t border-white/10 flex items-center justify-around text-white"
      >
        <button
          type="button"
          onClick={handleBack}
          aria-label="Back"
          className="min-w-[64px] min-h-[44px] flex items-center justify-center hover:bg-white/10 rounded-full cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveApp(null);
            setDrawerOpen(false);
            setShadeOpen(false);
            setRecentsOpen(false);
          }}
          aria-label="Home"
          className="min-w-[64px] min-h-[44px] flex items-center justify-center hover:bg-white/10 rounded-full cursor-pointer"
        >
          <Circle className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => {
            setRecentsOpen((p) => !p);
            setDrawerOpen(false);
            setShadeOpen(false);
          }}
          aria-label="Recents"
          className="min-w-[64px] min-h-[44px] flex items-center justify-center hover:bg-white/10 rounded-full cursor-pointer"
        >
          <Square className="w-4 h-4" />
        </button>
      </nav>
    </div>
  );
};
