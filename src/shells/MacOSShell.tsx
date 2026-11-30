import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Battery,
  Bell,
  LayoutGrid,
  Moon,
  Search,
  SlidersHorizontal,
  Sun,
  Volume2,
  VolumeX,
  Wifi,
  X,
} from 'lucide-react';
import { APP_LIST, APP_REGISTRY } from '../data/apps';
import { useOS } from '../context/OSContext';
import type { AppId } from '../types/os';
import { WallpaperLayer } from '../components/WallpaperLayer';
import { AppIcon } from '../components/AppIcon';
import { DesktopWindow } from '../components/DesktopWindow';

const DESKTOP_RIGHT_ICONS: AppId[] = ['about', 'projects', 'hackifypro', 'explorer', 'terminal'];

const DOCK_APPS: AppId[] = [
  'explorer',
  'browser',
  'about',
  'projects',
  'hackifypro',
  'terminal',
  'contact',
  'settings',
];

export const MacOSShell: React.FC = () => {
  const {
    preferences,
    updatePreferences,
    windows,
    activeWindowId,
    openApp,
    focusWindow,
    closeWindow,
    minimizeWindow,
    snapWindow,
    notifications,
    dismissNotification,
    clearNotifications,
    markAllNotificationsRead,
    lockOS,
    setIsSearchOpen,
    effectiveMotionDuration,
  } = useOS();

  const [launchpadOpen, setLaunchpadOpen] = useState(false);
  const [launchpadQuery, setLaunchpadQuery] = useState('');
  const [controlOpen, setControlOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [appleMenuOpen, setAppleMenuOpen] = useState(false);
  const [hoveredDockIdx, setHoveredDockIdx] = useState<number | null>(null);
  const [selectedIcon, setSelectedIcon] = useState<AppId | null>(null);
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const activeAppTitle = activeWindowId ? APP_REGISTRY[activeWindowId].title : 'Finder';
  const unreadCount = notifications.filter((n) => !n.read).length;

  const getDockScale = (idx: number) => {
    if (hoveredDockIdx === null || preferences.animationIntensity === 'off') return 1;
    const dist = Math.abs(hoveredDockIdx - idx);
    if (dist === 0) return 1.32;
    if (dist === 1) return 1.16;
    if (dist === 2) return 1.06;
    return 1;
  };

  const handleDockClick = (appId: AppId) => {
    const win = windows.find((w) => w.id === appId);
    if (!win) {
      openApp(appId);
    } else if (win.isMinimized) {
      focusWindow(appId);
    } else if (activeWindowId === appId) {
      minimizeWindow(appId);
    } else {
      focusWindow(appId);
    }
  };

  const filteredLaunchpad = APP_LIST.filter(
    (a) =>
      !launchpadQuery.trim() ||
      a.title.toLowerCase().includes(launchpadQuery.trim().toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 h-[100dvh] overflow-hidden select-none"
      onContextMenu={(e) => {
        if ((e.target as HTMLElement).closest('[role="dialog"]')) return;
        e.preventDefault();
        setContextMenu({
          x: Math.min(e.clientX, window.innerWidth - 210),
          y: Math.min(e.clientY, window.innerHeight - 220),
        });
      }}
      onClick={() => {
        setContextMenu(null);
        setAppleMenuOpen(false);
        setControlOpen(false);
        setNotifOpen(false);
        setSelectedIcon(null);
      }}
    >
      <WallpaperLayer wallpaperId={preferences.desktopWallpaper} mode={preferences.mode} />

      {/* Authentic macOS Menu Bar */}
      <header
        onClick={(e) => e.stopPropagation()}
        className="fixed top-0 left-0 right-0 h-[28px] z-[320] px-3 bg-white/75 dark:bg-[#111513]/75 backdrop-blur-2xl border-b border-black/10 dark:border-white/10 flex items-center justify-between text-[13px] text-slate-900 dark:text-white"
      >
        <div className="flex items-center gap-3.5">
          <div className="relative">
            <button
              type="button"
              onClick={() => setAppleMenuOpen((p) => !p)}
              aria-label="System Menu"
              className="px-2 py-0.5 rounded hover:bg-black/10 dark:hover:bg-white/15 font-semibold tracking-tight cursor-pointer flex items-center gap-1.5 text-xs"
            >
              <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
                <path d="M8 1.5 L14 5 V11 L8 14.5 L2 11 V5 Z" />
              </svg>
            </button>
            {appleMenuOpen && (
              <div className="absolute left-0 top-7 w-52 p-1.5 rounded-xl bg-white/95 dark:bg-[#1b211e]/95 backdrop-blur-2xl border border-black/10 dark:border-white/15 shadow-2xl space-y-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    openApp('sysinfo');
                    setAppleMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-1.5 rounded-md hover:bg-[#0a84ff] hover:text-white cursor-pointer"
                >
                  About This Computer
                </button>
                <div className="my-1 border-t border-black/10 dark:border-white/10" />
                <button
                  type="button"
                  onClick={() => {
                    openApp('settings');
                    setAppleMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-1.5 rounded-md hover:bg-[#0a84ff] hover:text-white cursor-pointer"
                >
                  System Settings...
                </button>
                <button
                  type="button"
                  onClick={() => {
                    openApp('theme');
                    setAppleMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-1.5 rounded-md hover:bg-[#0a84ff] hover:text-white cursor-pointer"
                >
                  Wallpaper...
                </button>
                <div className="my-1 border-t border-black/10 dark:border-white/10" />
                <button
                  type="button"
                  onClick={() => {
                    setAppleMenuOpen(false);
                    lockOS();
                  }}
                  className="w-full text-left px-3 py-1.5 rounded-md hover:bg-[#0a84ff] hover:text-white cursor-pointer"
                >
                  Lock Screen
                </button>
              </div>
            )}
          </div>

          <span className="font-semibold text-xs hidden sm:inline">{activeAppTitle}</span>

          <nav className="hidden md:flex items-center gap-3.5 text-xs text-slate-800 dark:text-white/90">
            <button
              type="button"
              onClick={() => openApp('explorer')}
              className="hover:opacity-75 cursor-pointer"
            >
              File
            </button>
            <button
              type="button"
              onClick={() => openApp('terminal')}
              className="hover:opacity-75 cursor-pointer"
            >
              Shell
            </button>
            <button
              type="button"
              onClick={() => activeWindowId && snapWindow(activeWindowId, 'left')}
              className="hover:opacity-75 cursor-pointer"
            >
              Tile Left
            </button>
            <button
              type="button"
              onClick={() => activeWindowId && snapWindow(activeWindowId, 'right')}
              className="hover:opacity-75 cursor-pointer"
            >
              Tile Right
            </button>
            <button
              type="button"
              onClick={() => activeWindowId && closeWindow(activeWindowId)}
              className="hover:opacity-75 cursor-pointer"
            >
              Window
            </button>
          </nav>
        </div>

        <div className="flex items-center gap-2.5 text-xs">
          <Wifi className="w-3.5 h-3.5 hidden sm:block" />
          <Battery className="w-4 h-4 hidden sm:block" />

          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            aria-label="Spotlight Search"
            className="p-1 rounded hover:bg-black/10 dark:hover:bg-white/15 cursor-pointer"
          >
            <Search className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => {
              setControlOpen((p) => !p);
              setNotifOpen(false);
            }}
            aria-label="Control Center"
            className="p-1 rounded hover:bg-black/10 dark:hover:bg-white/15 cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => {
              setNotifOpen((p) => !p);
              setControlOpen(false);
              markAllNotificationsRead();
            }}
            aria-label="Notification Center"
            className="relative flex items-center gap-2 px-1.5 py-0.5 rounded hover:bg-black/10 dark:hover:bg-white/15 tabular-nums cursor-pointer"
          >
            <span className="font-medium">
              {now.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' })}{' '}
              {now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
            {unreadCount > 0 && (
              <Bell className="w-3 h-3 text-emerald-400" />
            )}
          </button>
        </div>
      </header>

      {/* Right-aligned Desktop Icons */}
      <main className="relative z-10 h-[calc(100%-108px)] mt-[28px] p-5 flex flex-col items-end flex-wrap-reverse content-end gap-2.5">
        {DESKTOP_RIGHT_ICONS.map((appId) => {
          const def = APP_REGISTRY[appId];
          const selected = selectedIcon === appId;
          return (
            <button
              key={appId}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIcon(appId);
              }}
              onDoubleClick={(e) => {
                e.stopPropagation();
                openApp(appId);
              }}
              className="w-24 p-1.5 rounded-lg flex flex-col items-center gap-1.5 text-center cursor-pointer"
            >
              <div
                className={`p-1 rounded-xl ${
                  selected ? 'bg-white/20 ring-1 ring-white/30' : ''
                }`}
              >
                <AppIcon appId={appId} size="lg" variant="macos" />
              </div>
              <span
                className={`text-[11px] font-medium px-1.5 py-0.5 rounded leading-tight ${
                  selected
                    ? 'bg-[#0a84ff] text-white'
                    : preferences.mode === 'dark'
                      ? 'text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.9)]'
                      : 'text-slate-900'
                }`}
              >
                {def.shortTitle}
              </span>
            </button>
          );
        })}
      </main>

      {/* Windows */}
      <AnimatePresence>
        {windows.map((win) => (
          <DesktopWindow key={win.id} win={win} shellStyle="macos" />
        ))}
      </AnimatePresence>

      {/* Control Center Popover */}
      {controlOpen && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="fixed top-9 right-3 z-[350] w-72 p-4 rounded-2xl bg-white/95 dark:bg-[#1a211e]/95 backdrop-blur-2xl border border-black/10 dark:border-white/15 shadow-2xl space-y-3 text-xs text-slate-800 dark:text-slate-100"
        >
          <p className="font-semibold">Control Center</p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() =>
                updatePreferences({ mode: preferences.mode === 'dark' ? 'light' : 'dark' })
              }
              className="p-3 rounded-xl bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/15 flex items-center gap-2 cursor-pointer"
            >
              {preferences.mode === 'dark' ? (
                <Moon className="w-4 h-4 text-sky-400" />
              ) : (
                <Sun className="w-4 h-4 text-amber-500" />
              )}
              <span>{preferences.mode === 'dark' ? 'Dark' : 'Light'}</span>
            </button>
            <button
              type="button"
              onClick={() => updatePreferences({ soundEnabled: !preferences.soundEnabled })}
              className="p-3 rounded-xl bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/15 flex items-center gap-2 cursor-pointer"
            >
              {preferences.soundEnabled ? (
                <Volume2 className="w-4 h-4 text-emerald-400" />
              ) : (
                <VolumeX className="w-4 h-4 opacity-70" />
              )}
              <span>{preferences.soundEnabled ? 'Sound On' : 'Muted'}</span>
            </button>
          </div>
          <button
            type="button"
            onClick={() => {
              openApp('theme');
              setControlOpen(false);
            }}
            className="w-full py-2 rounded-xl bg-[#0a84ff] hover:brightness-110 text-white font-medium cursor-pointer"
          >
            Display & Wallpaper Settings
          </button>
        </div>
      )}

      {/* Notification Popover */}
      {notifOpen && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="fixed top-9 right-3 z-[350] w-80 p-4 rounded-2xl bg-white/95 dark:bg-[#1a211e]/95 backdrop-blur-2xl border border-black/10 dark:border-white/15 shadow-2xl space-y-2.5 text-xs text-slate-800 dark:text-slate-100"
        >
          <div className="flex items-center justify-between">
            <span className="font-semibold">Notifications</span>
            {notifications.length > 0 && (
              <button
                type="button"
                onClick={clearNotifications}
                className="text-[#0a84ff] hover:underline cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
          <div className="space-y-2 max-h-64 overflow-y-auto os-scroll">
            {notifications.map((n) => (
              <div
                key={n.id}
                className="p-3 rounded-xl bg-black/5 dark:bg-white/8 border border-black/5 dark:border-white/10 relative"
              >
                <p className="font-semibold pr-5">{n.title}</p>
                <p className="text-[11px] opacity-80 mt-0.5">{n.body}</p>
                <button
                  type="button"
                  onClick={() => dismissNotification(n.id)}
                  className="absolute top-2 right-2 p-0.5 opacity-60 hover:opacity-100 cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Desktop Context Menu */}
      {contextMenu && (
        <div
          onClick={(e) => e.stopPropagation()}
          style={{ left: contextMenu.x, top: contextMenu.y }}
          className="fixed z-[350] w-48 p-1.5 rounded-xl bg-white/95 dark:bg-[#1b211e]/95 backdrop-blur-2xl border border-black/10 dark:border-white/15 shadow-2xl text-xs text-slate-800 dark:text-slate-100 space-y-0.5"
        >
          <button
            type="button"
            onClick={() => {
              openApp('explorer');
              setContextMenu(null);
            }}
            className="w-full text-left px-3 py-1.5 rounded-md hover:bg-[#0a84ff] hover:text-white cursor-pointer"
          >
            New Finder Window
          </button>
          <button
            type="button"
            onClick={() => {
              openApp('theme');
              setContextMenu(null);
            }}
            className="w-full text-left px-3 py-1.5 rounded-md hover:bg-[#0a84ff] hover:text-white cursor-pointer"
          >
            Change Wallpaper...
          </button>
          <button
            type="button"
            onClick={() => {
              openApp('terminal');
              setContextMenu(null);
            }}
            className="w-full text-left px-3 py-1.5 rounded-md hover:bg-[#0a84ff] hover:text-white cursor-pointer"
          >
            Open Terminal
          </button>
          <div className="my-1 border-t border-black/10 dark:border-white/10" />
          <button
            type="button"
            onClick={() => {
              setContextMenu(null);
              lockOS();
            }}
            className="w-full text-left px-3 py-1.5 rounded-md hover:bg-[#0a84ff] hover:text-white cursor-pointer"
          >
            Lock Screen
          </button>
        </div>
      )}

      {/* Launchpad Overlay */}
      <AnimatePresence>
        {launchpadOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: effectiveMotionDuration }}
            onClick={() => setLaunchpadOpen(false)}
            className="fixed inset-0 z-[400] bg-black/60 backdrop-blur-2xl flex flex-col items-center pt-16 px-6 pb-24"
          >
            <div className="w-full max-w-xs mb-10" onClick={(e) => e.stopPropagation()}>
              <input
                type="search"
                value={launchpadQuery}
                onChange={(e) => setLaunchpadQuery(e.target.value)}
                placeholder="Search"
                className="w-full px-4 py-2 rounded-lg bg-white/15 border border-white/20 text-white placeholder:text-white/55 text-xs text-center focus:outline-none focus:ring-2 focus:ring-white/40"
              />
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-7 gap-6 max-w-4xl"
            >
              {filteredLaunchpad.map((app) => (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => {
                    openApp(app.id);
                    setLaunchpadOpen(false);
                    setLaunchpadQuery('');
                  }}
                  className="flex flex-col items-center gap-2 group cursor-pointer"
                >
                  <div className="group-hover:scale-110 transition-transform">
                    <AppIcon appId={app.id} size="xl" variant="macos" />
                  </div>
                  <span className="text-xs text-white font-medium text-center">
                    {app.shortTitle}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Authentic macOS Floating Glass Dock */}
      <nav
        aria-label="macOS Dock"
        onClick={(e) => e.stopPropagation()}
        onMouseLeave={() => setHoveredDockIdx(null)}
        className="fixed bottom-2.5 left-1/2 -translate-x-1/2 z-[320] px-2.5 py-2 rounded-2xl bg-white/30 dark:bg-black/35 backdrop-blur-2xl ring-1 ring-white/25 shadow-[0_12px_36px_rgba(0,0,0,0.45)] flex items-end gap-2 max-w-[calc(100vw-24px)]"
      >
        <button
          type="button"
          onClick={() => setLaunchpadOpen((p) => !p)}
          onMouseEnter={() => setHoveredDockIdx(0)}
          className="relative flex flex-col items-center transition-transform duration-150 origin-bottom cursor-pointer shrink-0"
          style={{ transform: `scale(${getDockScale(0)})` }}
        >
          {hoveredDockIdx === 0 && (
            <span className="absolute -top-9 px-2 py-0.5 rounded bg-black/80 text-white text-[10px] font-medium whitespace-nowrap pointer-events-none">
              Launchpad
            </span>
          )}
          <div className="w-10 h-10 rounded-[22%] bg-gradient-to-b from-slate-700 to-slate-900 flex items-center justify-center text-white ring-1 ring-white/20 shadow-md">
            <LayoutGrid className="w-5 h-5" />
          </div>
        </button>

        {DOCK_APPS.map((appId, i) => {
          const idx = i + 1;
          const scale = getDockScale(idx);
          const isOpen = windows.some((w) => w.id === appId);
          return (
            <button
              key={appId}
              type="button"
              onClick={() => handleDockClick(appId)}
              onMouseEnter={() => setHoveredDockIdx(idx)}
              aria-label={APP_REGISTRY[appId].title}
              className="relative flex flex-col items-center transition-transform duration-150 origin-bottom cursor-pointer shrink-0"
              style={{ transform: `scale(${scale})` }}
            >
              {hoveredDockIdx === idx && (
                <span className="absolute -top-9 px-2 py-0.5 rounded bg-black/80 text-white text-[10px] font-medium whitespace-nowrap pointer-events-none">
                  {APP_REGISTRY[appId].shortTitle}
                </span>
              )}
              <AppIcon appId={appId} size="md" variant="macos" />
              {isOpen && (
                <span className="w-1 h-1 rounded-full bg-white/85 mt-0.5" />
              )}
            </button>
          );
        })}

        <div className="w-px h-8 bg-white/25 mx-0.5 self-center shrink-0" />

        <button
          type="button"
          onClick={() => handleDockClick('trash')}
          onMouseEnter={() => setHoveredDockIdx(DOCK_APPS.length + 1)}
          aria-label="Trash"
          className="relative flex flex-col items-center transition-transform duration-150 origin-bottom cursor-pointer shrink-0"
          style={{ transform: `scale(${getDockScale(DOCK_APPS.length + 1)})` }}
        >
          {hoveredDockIdx === DOCK_APPS.length + 1 && (
            <span className="absolute -top-9 px-2 py-0.5 rounded bg-black/80 text-white text-[10px] font-medium whitespace-nowrap pointer-events-none">
              Trash
            </span>
          )}
          <AppIcon appId="trash" size="md" variant="macos" />
        </button>
      </nav>
    </div>
  );
};
