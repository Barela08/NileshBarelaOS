import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Bell,
  Lock,
  Moon,
  Search,
  Sun,
  Volume2,
  VolumeX,
  Wifi,
  X,
  Terminal,
  FolderOpen,
  Palette,
  Info,
  Monitor,
  FileText,
} from 'lucide-react';
import { APP_LIST, APP_REGISTRY } from '../data/apps';
import { PERSONAL_PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { useOS } from '../context/OSContext';
import type { AppId } from '../types/os';
import { WallpaperLayer } from '../components/WallpaperLayer';
import { AppIcon } from '../components/AppIcon';
import { DesktopWindow } from '../components/DesktopWindow';

const DESKTOP_APPS: AppId[] = [
  'about',
  'projects',
  'hackifypro',
  'skills',
  'resume',
  'contact',
  'terminal',
  'explorer',
  'trash',
];

const PINNED_TASKBAR_APPS: AppId[] = [
  'explorer',
  'browser',
  'projects',
  'hackifypro',
  'terminal',
  'contact',
  'settings',
];

export const WindowsShell: React.FC = () => {
  const {
    preferences,
    updatePreferences,
    windows,
    activeWindowId,
    openApp,
    focusWindow,
    minimizeWindow,
    notifications,
    dismissNotification,
    clearNotifications,
    markAllNotificationsRead,
    lockOS,
    setIsSearchOpen,
    effectiveMotionDuration,
  } = useOS();

  const [selectedDesktopApp, setSelectedDesktopApp] = useState<AppId | null>(null);
  const [startOpen, setStartOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [quickSettingsOpen, setQuickSettingsOpen] = useState(false);
  const [startQuery, setStartQuery] = useState('');
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const taskbarAppIds = Array.from(
    new Set<AppId>([...PINNED_TASKBAR_APPS, ...windows.map((w) => w.id)])
  );

  const handleTaskbarClick = (appId: AppId) => {
    const existing = windows.find((w) => w.id === appId);
    if (!existing) {
      openApp(appId);
      return;
    }
    if (existing.isMinimized) {
      focusWindow(appId);
      return;
    }
    if (activeWindowId === appId) {
      minimizeWindow(appId);
    } else {
      focusWindow(appId);
    }
  };

  const handleDesktopContextMenu = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('[role="dialog"]')) return;
    e.preventDefault();
    setStartOpen(false);
    setNotifOpen(false);
    setQuickSettingsOpen(false);
    const x = Math.min(e.clientX, window.innerWidth - 220);
    const y = Math.min(e.clientY, window.innerHeight - 260);
    setContextMenu({ x, y });
  };

  const filteredStartApps = APP_LIST.filter(
    (a) =>
      !startQuery.trim() ||
      a.title.toLowerCase().includes(startQuery.trim().toLowerCase()) ||
      a.description.toLowerCase().includes(startQuery.trim().toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 h-[100dvh] overflow-hidden select-none"
      onContextMenu={handleDesktopContextMenu}
      onClick={() => {
        setContextMenu(null);
        setSelectedDesktopApp(null);
        setStartOpen(false);
        setNotifOpen(false);
        setQuickSettingsOpen(false);
      }}
    >
      <WallpaperLayer wallpaperId={preferences.desktopWallpaper} mode={preferences.mode} />

      {/* Desktop Icons Grid */}
      <main
        className="relative z-10 h-[calc(100%-48px)] p-3 flex flex-col flex-wrap content-start gap-1 w-fit"
        aria-label="Desktop icons"
      >
        {DESKTOP_APPS.map((appId) => {
          const def = APP_REGISTRY[appId];
          const isSelected = selectedDesktopApp === appId;
          return (
            <button
              key={appId}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedDesktopApp(appId);
              }}
              onDoubleClick={(e) => {
                e.stopPropagation();
                openApp(appId);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') openApp(appId);
              }}
              className={`w-[84px] px-1.5 py-2 rounded-[6px] flex flex-col items-center gap-1.5 text-center transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-white/20 ring-1 ring-white/35 backdrop-blur-xs'
                  : 'hover:bg-white/10'
              }`}
            >
              <AppIcon appId={appId} size="lg" variant="windows" />
              <span
                className={`text-[11px] font-normal leading-tight line-clamp-2 ${
                  preferences.mode === 'dark'
                    ? 'text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.9)]'
                    : 'text-slate-900'
                }`}
              >
                {def.title}
              </span>
            </button>
          );
        })}
      </main>

      {/* Application Windows */}
      <AnimatePresence>
        {windows.map((win) => (
          <DesktopWindow key={win.id} win={win} shellStyle="windows" />
        ))}
      </AnimatePresence>

      {/* Right-Click Context Menu */}
      {contextMenu && (
        <div
          onClick={(e) => e.stopPropagation()}
          style={{ left: contextMenu.x, top: contextMenu.y }}
          className="fixed z-[350] w-52 p-1.5 rounded-xl bg-white/95 dark:bg-[#191f1c]/95 backdrop-blur-xl border border-slate-200 dark:border-white/12 shadow-2xl text-xs text-slate-800 dark:text-slate-100 space-y-0.5"
        >
          <button
            type="button"
            onClick={() => {
              openApp('terminal');
              setContextMenu(null);
            }}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 text-left cursor-pointer"
          >
            <Terminal className="w-3.5 h-3.5 text-emerald-500" />
            <span>Open in Terminal</span>
          </button>
          <button
            type="button"
            onClick={() => {
              openApp('explorer');
              setContextMenu(null);
            }}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 text-left cursor-pointer"
          >
            <FolderOpen className="w-3.5 h-3.5 text-amber-500" />
            <span>Open File Explorer</span>
          </button>
          <button
            type="button"
            onClick={() => {
              openApp('theme');
              setContextMenu(null);
            }}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 text-left cursor-pointer"
          >
            <Palette className="w-3.5 h-3.5 text-sky-500" />
            <span>Personalize</span>
          </button>
          <button
            type="button"
            onClick={() => {
              openApp('sysinfo');
              setContextMenu(null);
            }}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 text-left cursor-pointer"
          >
            <Info className="w-3.5 h-3.5 text-slate-400" />
            <span>Display settings</span>
          </button>
          <div className="my-1 border-t border-slate-200 dark:border-white/10" />
          <button
            type="button"
            onClick={() => {
              openApp('settings');
              setContextMenu(null);
            }}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 text-left cursor-pointer"
          >
            <Monitor className="w-3.5 h-3.5 text-slate-400" />
            <span>Settings</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setContextMenu(null);
              lockOS();
            }}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 text-left cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5 text-slate-400" />
            <span>Lock</span>
          </button>
        </div>
      )}

      {/* Windows 11 Start Menu */}
      <AnimatePresence>
        {startOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: effectiveMotionDuration }}
            onClick={(e) => e.stopPropagation()}
            className="fixed bottom-14 left-3 sm:left-1/2 sm:-translate-x-1/2 z-[320] w-[calc(100vw-24px)] max-w-[560px] rounded-xl bg-white/95 dark:bg-[#161c19]/95 backdrop-blur-2xl border border-slate-200 dark:border-white/12 shadow-[0_24px_60px_rgba(0,0,0,0.45)] overflow-hidden text-slate-800 dark:text-slate-100"
          >
            <div className="p-5 pb-3">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={startQuery}
                  onChange={(e) => setStartQuery(e.target.value)}
                  placeholder="Search for apps, projects, and files"
                  className="w-full min-h-[38px] pl-10 pr-4 py-1.5 rounded-full bg-slate-100 dark:bg-[#0e1311] border border-slate-200 dark:border-white/10 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                />
              </div>
            </div>

            <div className="px-5 py-3 max-h-[370px] overflow-y-auto os-scroll space-y-5">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-slate-900 dark:text-white">
                    Pinned
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    {filteredStartApps.length} apps
                  </span>
                </div>
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-1.5">
                  {filteredStartApps.map((app) => (
                    <button
                      key={app.id}
                      type="button"
                      onClick={() => {
                        openApp(app.id);
                        setStartOpen(false);
                        setStartQuery('');
                      }}
                      className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 flex flex-col items-center gap-1.5 text-center transition-colors cursor-pointer"
                    >
                      <AppIcon appId={app.id} size="md" variant="windows" />
                      <span className="text-[11px] font-normal leading-tight line-clamp-1">
                        {app.shortTitle}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-900 dark:text-white mb-2">
                  Recommended
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {PROJECTS.slice(0, 2).map((proj) => (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => {
                        openApp('projects');
                        setStartOpen(false);
                      }}
                      className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 text-left cursor-pointer"
                    >
                      <FileText className="w-5 h-5 text-sky-500 shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs font-medium truncate">{proj.name}</p>
                        <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                          {proj.status}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-6 py-3 bg-slate-100/90 dark:bg-[#101513] border-t border-slate-200 dark:border-white/10 flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  openApp('about');
                  setStartOpen(false);
                }}
                className="flex items-center gap-2.5 hover:opacity-85 cursor-pointer"
              >
                <AppIcon appId="about" size="sm" variant="android" />
                <span className="text-xs font-medium text-slate-900 dark:text-white">
                  {PERSONAL_PROFILE.name}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setStartOpen(false);
                  lockOS();
                }}
                aria-label="Lock screen"
                title="Lock screen"
                className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300 cursor-pointer"
              >
                <Lock className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Windows 11 Quick Settings Flyout */}
      <AnimatePresence>
        {quickSettingsOpen && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 14 }}
            transition={{ duration: effectiveMotionDuration }}
            onClick={(e) => e.stopPropagation()}
            className="fixed bottom-14 right-3 z-[320] w-72 rounded-xl bg-white/95 dark:bg-[#161c19]/95 backdrop-blur-2xl border border-slate-200 dark:border-white/12 shadow-2xl p-4 space-y-3 text-slate-800 dark:text-slate-100"
          >
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() =>
                  updatePreferences({ mode: preferences.mode === 'dark' ? 'light' : 'dark' })
                }
                className={`p-3 rounded-lg border text-left text-xs font-medium flex items-center gap-2 cursor-pointer ${
                  preferences.mode === 'dark'
                    ? 'bg-emerald-600 border-emerald-500 text-white'
                    : 'bg-slate-100 border-slate-200 text-slate-900'
                }`}
              >
                {preferences.mode === 'dark' ? (
                  <Moon className="w-4 h-4" />
                ) : (
                  <Sun className="w-4 h-4" />
                )}
                <span>{preferences.mode === 'dark' ? 'Dark Mode' : 'Light Mode'}</span>
              </button>

              <button
                type="button"
                onClick={() => updatePreferences({ soundEnabled: !preferences.soundEnabled })}
                className={`p-3 rounded-lg border text-left text-xs font-medium flex items-center gap-2 cursor-pointer ${
                  preferences.soundEnabled
                    ? 'bg-emerald-600 border-emerald-500 text-white'
                    : 'bg-slate-100 dark:bg-white/5 border-slate-200 dark:border-white/10'
                }`}
              >
                {preferences.soundEnabled ? (
                  <Volume2 className="w-4 h-4" />
                ) : (
                  <VolumeX className="w-4 h-4" />
                )}
                <span>{preferences.soundEnabled ? 'Audio On' : 'Muted'}</span>
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                openApp('settings');
                setQuickSettingsOpen(false);
              }}
              className="w-full py-2 rounded-lg bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-xs font-medium cursor-pointer"
            >
              All Settings
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Notification Center Drawer */}
      <AnimatePresence>
        {notifOpen && (
          <motion.aside
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 24 }}
            transition={{ duration: effectiveMotionDuration }}
            onClick={(e) => e.stopPropagation()}
            className="fixed bottom-14 right-3 z-[320] w-80 max-w-[calc(100vw-24px)] rounded-xl bg-white/95 dark:bg-[#161c19]/95 backdrop-blur-2xl border border-slate-200 dark:border-white/12 shadow-2xl p-4 space-y-3 text-slate-800 dark:text-slate-100"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-semibold text-slate-900 dark:text-white">
                Notifications
              </h2>
              {notifications.length > 0 && (
                <button
                  type="button"
                  onClick={clearNotifications}
                  className="text-[11px] text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
                >
                  Clear all
                </button>
              )}
            </div>
            <div className="space-y-2 max-h-72 overflow-y-auto os-scroll">
              {notifications.length === 0 ? (
                <p className="text-xs text-slate-500 dark:text-slate-400 py-6 text-center">
                  No new notifications
                </p>
              ) : (
                notifications.map((n) => (
                  <div
                    key={n.id}
                    className="p-3 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 space-y-1 relative"
                  >
                    <div className="flex items-center justify-between gap-2 pr-5">
                      <span className="text-xs font-semibold text-slate-900 dark:text-white">
                        {n.title}
                      </span>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400">
                        {n.timestamp}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300">{n.body}</p>
                    <button
                      type="button"
                      onClick={() => dismissNotification(n.id)}
                      aria-label="Dismiss notification"
                      className="absolute top-2.5 right-2.5 p-0.5 rounded hover:bg-black/10 dark:hover:bg-white/10 cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Windows 11 Taskbar */}
      <footer
        onClick={(e) => e.stopPropagation()}
        className="fixed bottom-0 left-0 right-0 h-[48px] z-[300] px-3 bg-white/88 dark:bg-[#111614]/88 backdrop-blur-2xl border-t border-slate-200/80 dark:border-white/10 flex items-center justify-between gap-2"
      >
        <div className="hidden lg:flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 min-w-[140px]">
          <span className="font-medium text-slate-800 dark:text-slate-200">Nilesh Barela</span>
        </div>

        {/* Center Taskbar Icons */}
        <div className="flex items-center gap-1 overflow-x-auto os-scroll">
          <button
            type="button"
            onClick={() => {
              setStartOpen((p) => !p);
              setNotifOpen(false);
              setQuickSettingsOpen(false);
            }}
            aria-label="Start Menu"
            className={`w-9 h-9 rounded-md flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
              startOpen
                ? 'bg-black/10 dark:bg-white/15'
                : 'hover:bg-black/5 dark:hover:bg-white/10'
            }`}
          >
            <svg viewBox="0 0 16 16" className="w-4 h-4 fill-[#0ea5e9]" aria-hidden="true">
              <rect x="1" y="1" width="6.5" height="6.5" rx="0.8" />
              <rect x="8.5" y="1" width="6.5" height="6.5" rx="0.8" />
              <rect x="1" y="8.5" width="6.5" height="6.5" rx="0.8" />
              <rect x="8.5" y="8.5" width="6.5" height="6.5" rx="0.8" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            aria-label="Search (Ctrl+K)"
            className="hidden sm:flex items-center gap-2 h-8 px-3 rounded-full bg-slate-200/75 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/15 text-xs text-slate-600 dark:text-slate-300 transition-colors cursor-pointer shrink-0 mx-0.5"
          >
            <Search className="w-3.5 h-3.5" />
            <span>Search</span>
          </button>

          {taskbarAppIds.map((appId) => {
            const win = windows.find((w) => w.id === appId);
            const isActive = activeWindowId === appId && win && !win.isMinimized;
            return (
              <button
                key={appId}
                type="button"
                onClick={() => handleTaskbarClick(appId)}
                title={APP_REGISTRY[appId].title}
                aria-label={APP_REGISTRY[appId].title}
                className={`relative w-10 h-9 rounded-md flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                  isActive
                    ? 'bg-black/8 dark:bg-white/12'
                    : 'hover:bg-black/5 dark:hover:bg-white/8'
                }`}
              >
                <AppIcon appId={appId} size="sm" variant="windows" />
                {win && (
                  <span
                    className={`absolute bottom-0.5 rounded-full transition-all ${
                      isActive ? 'w-3.5 h-[3px] bg-sky-400' : 'w-1.5 h-[3px] bg-slate-400'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Right System Tray */}
        <div className="flex items-center gap-1 text-slate-700 dark:text-slate-200 shrink-0">
          <button
            type="button"
            onClick={() => {
              setQuickSettingsOpen((p) => !p);
              setNotifOpen(false);
              setStartOpen(false);
            }}
            aria-label="Quick Settings"
            className="px-2 py-1.5 rounded-md hover:bg-black/5 dark:hover:bg-white/10 flex items-center gap-2 cursor-pointer"
          >
            <Wifi className="w-3.5 h-3.5" />
            {preferences.soundEnabled ? (
              <Volume2 className="w-3.5 h-3.5" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 opacity-75" />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setNotifOpen((p) => !p);
              setStartOpen(false);
              setQuickSettingsOpen(false);
              markAllNotificationsRead();
            }}
            aria-label="Notifications and Clock"
            className="px-2 py-1 rounded-md hover:bg-black/5 dark:hover:bg-white/10 flex items-center gap-2 cursor-pointer"
          >
            <div className="text-right leading-tight tabular-nums">
              <div className="text-[11px] font-medium">
                {now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
              <div className="text-[10px] opacity-75">
                {now.toLocaleDateString([], { month: 'numeric', day: 'numeric', year: 'numeric' })}
              </div>
            </div>
            <div className="relative">
              <Bell className="w-3.5 h-3.5" />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-sky-400" />
              )}
            </div>
          </button>
        </div>
      </footer>
    </div>
  );
};
