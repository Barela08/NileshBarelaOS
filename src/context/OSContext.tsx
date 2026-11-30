import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { ACCENT_PALETTES, APP_REGISTRY } from '../data/apps';
import { INITIAL_TRASH_ITEMS } from '../data/filesystem';
import type {
  AppId,
  OSNotification,
  ThemePreferences,
  TrashItem,
  WindowSnap,
  WindowState,
} from '../types/os';
import { getPlatformSnapshot, type PlatformDetectionResult } from '../utils/platformDetector';
import { playOSSound } from '../utils/sound';

const PREFS_STORAGE_KEY = 'nilesh_os_preferences_v1';
const TRASH_STORAGE_KEY = 'nilesh_os_trash_v1';

export const DEFAULT_PREFERENCES: ThemePreferences = {
  mode: 'dark',
  accent: 'emerald',
  desktopWallpaper: 'emerald-horizon',
  mobileWallpaper: 'mobile-canopy',
  soundEnabled: false,
  animationIntensity: 'full',
  experienceOverride: 'auto',
  skipBootAnimation: true,
};

function loadPreferences(): ThemePreferences {
  if (typeof window === 'undefined') return DEFAULT_PREFERENCES;
  try {
    const raw = window.localStorage.getItem(PREFS_STORAGE_KEY);
    if (!raw) return DEFAULT_PREFERENCES;
    const parsed = JSON.parse(raw) as Partial<ThemePreferences>;
    // Always default to automatic device detection on fresh page load
    return { ...DEFAULT_PREFERENCES, ...parsed, experienceOverride: 'auto' };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

function loadTrash(): TrashItem[] {
  if (typeof window === 'undefined') return INITIAL_TRASH_ITEMS;
  try {
    const raw = window.localStorage.getItem(TRASH_STORAGE_KEY);
    if (!raw) return INITIAL_TRASH_ITEMS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : INITIAL_TRASH_ITEMS;
  } catch {
    return INITIAL_TRASH_ITEMS;
  }
}

interface OSContextValue {
  preferences: ThemePreferences;
  updatePreferences: (patch: Partial<ThemePreferences>) => void;
  resetPreferences: () => void;
  platform: PlatformDetectionResult;
  bootPhase: 'booting' | 'locked' | 'unlocked';
  setBootPhase: (phase: 'booting' | 'locked' | 'unlocked') => void;
  unlockOS: () => void;
  lockOS: () => void;
  restartOS: () => void;
  windows: WindowState[];
  activeWindowId: AppId | null;
  openApp: (appId: AppId, payload?: Record<string, string>) => void;
  closeWindow: (appId: AppId) => void;
  focusWindow: (appId: AppId) => void;
  minimizeWindow: (appId: AppId) => void;
  toggleMaximizeWindow: (appId: AppId) => void;
  snapWindow: (appId: AppId, snap: WindowSnap) => void;
  moveWindow: (appId: AppId, x: number, y: number) => void;
  resizeWindow: (appId: AppId, width: number, height: number) => void;
  notifications: OSNotification[];
  addNotification: (title: string, body: string, appId?: AppId) => void;
  dismissNotification: (id: string) => void;
  clearNotifications: () => void;
  markAllNotificationsRead: () => void;
  trashItems: TrashItem[];
  restoredTrashIds: string[];
  restoreTrashItem: (id: string) => void;
  emptyTrash: () => void;
  resetTrash: () => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  effectiveMotionDuration: number;
}

const OSContext = createContext<OSContextValue | null>(null);

export const OSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [preferences, setPreferences] = useState<ThemePreferences>(loadPreferences);
  const [platform, setPlatform] = useState<PlatformDetectionResult>(() =>
    getPlatformSnapshot(loadPreferences().experienceOverride)
  );

  // Zero-delay initial render: phones open directly to authentic Lock Screen; desktop & tablet open directly to OS
  const [bootPhase, setBootPhase] = useState<'booting' | 'locked' | 'unlocked'>(() => {
    const snap = getPlatformSnapshot(loadPreferences().experienceOverride);
    return snap.isMobileViewport ? 'locked' : 'unlocked';
  });

  const [windows, setWindows] = useState<WindowState[]>(() => {
    const def = APP_REGISTRY.about;
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
    const width = Math.min(def.defaultWidth, Math.max(320, vw - 48));
    const height = Math.min(def.defaultHeight, Math.max(300, vh - 120));
    return [
      {
        id: 'about',
        title: def.title,
        x: Math.max(16, Math.min(vw - width - 16, Math.round((vw - width) / 2))),
        y: Math.max(38, Math.min(vh - height - 64, Math.round((vh - height) / 2) - 16)),
        width,
        height,
        zIndex: 10,
        isMinimized: false,
        isMaximized: false,
        snap: 'none',
      },
    ];
  });
  const [activeWindowId, setActiveWindowId] = useState<AppId | null>('about');
  const [topZ, setTopZ] = useState(11);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const [notifications, setNotifications] = useState<OSNotification[]>([
    {
      id: 'welcome-1',
      appId: 'about',
      title: 'NILESH OS',
      body: 'Portfolio workspace ready for Nilesh Barela & HackifyPro.',
      timestamp: 'Now',
      read: false,
    },
    {
      id: 'welcome-2',
      appId: 'projects',
      title: 'Project Explorer',
      body: 'My Money Manager and RESTO OS repositories are available to inspect.',
      timestamp: 'Today',
      read: false,
    },
  ]);

  const [trashItems, setTrashItems] = useState<TrashItem[]>(loadTrash);
  const [restoredTrashIds, setRestoredTrashIds] = useState<string[]>([]);

  useEffect(() => {
    const root = document.documentElement;
    if (preferences.mode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const palette = ACCENT_PALETTES[preferences.accent] || ACCENT_PALETTES.emerald;
    root.style.setProperty('--os-accent', palette.primary);
    root.style.setProperty('--os-accent-secondary', palette.secondary);
    root.style.setProperty('--os-accent-rgb', palette.rgb);

    try {
      window.localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(preferences));
    } catch {
      // Ignore storage errors
    }
  }, [preferences]);

  useEffect(() => {
    try {
      window.localStorage.setItem(TRASH_STORAGE_KEY, JSON.stringify(trashItems));
    } catch {
      // Ignore storage errors
    }
  }, [trashItems]);

  useEffect(() => {
    const getSignalFingerprint = () => {
      const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
      const plat = typeof navigator !== 'undefined' ? navigator.platform : '';
      const touch = typeof navigator !== 'undefined' ? navigator.maxTouchPoints || 0 : 0;
      const coarse = window.matchMedia?.('(pointer: coarse)').matches ?? false;
      const noHover = window.matchMedia?.('(hover: none)').matches ?? false;
      return `${ua}|${plat}|${touch}|${window.innerWidth}x${window.innerHeight}|${coarse}|${noHover}|${preferences.experienceOverride}`;
    };

    let lastFingerprint = '';

    const refreshPlatform = () => {
      const next = getPlatformSnapshot(preferences.experienceOverride);
      setPlatform((prev) => {
        const unchanged =
          prev.detectedPlatform === next.detectedPlatform &&
          prev.activePlatform === next.activePlatform &&
          prev.tabletBrand === next.tabletBrand &&
          prev.isMobileViewport === next.isMobileViewport &&
          prev.isTabletViewport === next.isTabletViewport &&
          prev.isTouchDevice === next.isTouchDevice &&
          prev.viewportWidth === next.viewportWidth &&
          prev.viewportHeight === next.viewportHeight &&
          prev.orientation === next.orientation &&
          prev.userAgentSummary === next.userAgentSummary;
        if (unchanged) return prev;

        if (prev.isMobileViewport && !next.isMobileViewport) {
          setBootPhase((phase) => (phase === 'locked' ? 'unlocked' : phase));
        }
        return next;
      });
      lastFingerprint = getSignalFingerprint();
    };

    refreshPlatform();

    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        refreshPlatform();
      }
    };

    window.addEventListener('resize', refreshPlatform);
    window.addEventListener('orientationchange', refreshPlatform);
    window.addEventListener('focus', refreshPlatform);
    document.addEventListener('visibilitychange', onVisibility);

    const coarseQuery = window.matchMedia?.('(pointer: coarse)');
    const hoverQuery = window.matchMedia?.('(hover: none)');
    coarseQuery?.addEventListener?.('change', refreshPlatform);
    hoverQuery?.addEventListener?.('change', refreshPlatform);

    // DevTools Device Toolbar can mutate navigator.userAgent / maxTouchPoints / pointer without firing resize
    const pollId = window.setInterval(() => {
      const fp = getSignalFingerprint();
      if (fp !== lastFingerprint) {
        refreshPlatform();
      }
    }, 400);

    return () => {
      window.removeEventListener('resize', refreshPlatform);
      window.removeEventListener('orientationchange', refreshPlatform);
      window.removeEventListener('focus', refreshPlatform);
      document.removeEventListener('visibilitychange', onVisibility);
      coarseQuery?.removeEventListener?.('change', refreshPlatform);
      hoverQuery?.removeEventListener?.('change', refreshPlatform);
      window.clearInterval(pollId);
    };
  }, [preferences.experienceOverride]);

  const updatePreferences = useCallback((patch: Partial<ThemePreferences>) => {
    setPreferences((prev) => ({ ...prev, ...patch }));
  }, []);

  const resetPreferences = useCallback(() => {
    setPreferences(DEFAULT_PREFERENCES);
    try {
      window.localStorage.removeItem(PREFS_STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  const addNotification = useCallback(
    (title: string, body: string, appId?: AppId) => {
      const entry: OSNotification = {
        id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        appId,
        title,
        body,
        timestamp: 'Just now',
        read: false,
      };
      setNotifications((prev) => [entry, ...prev].slice(0, 12));
      playOSSound('notify', preferences.soundEnabled);
    },
    [preferences.soundEnabled]
  );

  const dismissNotification = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const clearNotifications = useCallback(() => {
    setNotifications([]);
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const unlockOS = useCallback(() => {
    playOSSound('unlock', preferences.soundEnabled);
    setBootPhase('unlocked');
  }, [preferences.soundEnabled]);

  const lockOS = useCallback(() => {
    playOSSound('click', preferences.soundEnabled);
    setBootPhase('locked');
  }, [preferences.soundEnabled]);

  const restartOS = useCallback(() => {
    playOSSound('click', preferences.soundEnabled);
    setBootPhase('booting');
  }, [preferences.soundEnabled]);

  const focusWindow = useCallback((appId: AppId) => {
    setTopZ((prevZ) => {
      const nextZ = prevZ + 1;
      setWindows((prev) =>
        prev.map((w) => (w.id === appId ? { ...w, zIndex: nextZ, isMinimized: false } : w))
      );
      return nextZ;
    });
    setActiveWindowId(appId);
  }, []);

  const openApp = useCallback(
    (appId: AppId, payload?: Record<string, string>) => {
      const def = APP_REGISTRY[appId];
      if (!def) return;
      playOSSound('open', preferences.soundEnabled);

      setTopZ((prevZ) => {
        const nextZ = prevZ + 1;
        setWindows((prev) => {
          const existing = prev.find((w) => w.id === appId);
          if (existing) {
            return prev.map((w) =>
              w.id === appId
                ? {
                    ...w,
                    isMinimized: false,
                    zIndex: nextZ,
                    payload: payload ?? w.payload,
                  }
                : w
            );
          }

          const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
          const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
          const width = Math.min(def.defaultWidth, Math.max(340, vw - 48));
          const height = Math.min(def.defaultHeight, Math.max(300, vh - 110));
          const offset = (prev.length % 6) * 26;
          const x = Math.max(16, Math.min(vw - width - 16, Math.round((vw - width) / 2) + offset - 30));
          const y = Math.max(38, Math.min(vh - height - 64, 48 + offset));

          return [
            ...prev,
            {
              id: appId,
              title: def.title,
              x,
              y,
              width,
              height,
              zIndex: nextZ,
              isMinimized: false,
              isMaximized: false,
              snap: 'none',
              payload,
            },
          ];
        });
        return nextZ;
      });
      setActiveWindowId(appId);
      setIsSearchOpen(false);
    },
    [preferences.soundEnabled]
  );

  const closeWindow = useCallback(
    (appId: AppId) => {
      playOSSound('close', preferences.soundEnabled);
      setWindows((prev) => {
        const next = prev.filter((w) => w.id !== appId);
        if (activeWindowId === appId) {
          const topRemaining = [...next]
            .filter((w) => !w.isMinimized)
            .sort((a, b) => b.zIndex - a.zIndex)[0];
          setActiveWindowId(topRemaining ? topRemaining.id : null);
        }
        return next;
      });
    },
    [activeWindowId, preferences.soundEnabled]
  );

  const minimizeWindow = useCallback(
    (appId: AppId) => {
      playOSSound('click', preferences.soundEnabled);
      setWindows((prev) => {
        const next = prev.map((w) => (w.id === appId ? { ...w, isMinimized: true } : w));
        const topRemaining = [...next]
          .filter((w) => !w.isMinimized)
          .sort((a, b) => b.zIndex - a.zIndex)[0];
        setActiveWindowId(topRemaining ? topRemaining.id : null);
        return next;
      });
    },
    [preferences.soundEnabled]
  );

  const toggleMaximizeWindow = useCallback(
    (appId: AppId) => {
      playOSSound('click', preferences.soundEnabled);
      setWindows((prev) =>
        prev.map((w) =>
          w.id === appId
            ? { ...w, isMaximized: !w.isMaximized, snap: 'none', isMinimized: false }
            : w
        )
      );
      setActiveWindowId(appId);
    },
    [preferences.soundEnabled]
  );

  const snapWindow = useCallback((appId: AppId, snap: WindowSnap) => {
    setWindows((prev) =>
      prev.map((w) =>
        w.id === appId
          ? { ...w, snap, isMaximized: false, isMinimized: false }
          : w
      )
    );
    setActiveWindowId(appId);
  }, []);

  const moveWindow = useCallback((appId: AppId, x: number, y: number) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === appId ? { ...w, x, y, snap: 'none' } : w))
    );
  }, []);

  const resizeWindow = useCallback((appId: AppId, width: number, height: number) => {
    const def = APP_REGISTRY[appId];
    setWindows((prev) =>
      prev.map((w) =>
        w.id === appId
          ? {
              ...w,
              width: Math.max(def?.minWidth || 320, width),
              height: Math.max(def?.minHeight || 280, height),
              isMaximized: false,
              snap: 'none',
            }
          : w
      )
    );
  }, []);

  const restoreTrashItem = useCallback((id: string) => {
    setTrashItems((prev) => prev.filter((item) => item.id !== id));
    setRestoredTrashIds((prev) => [...prev, id]);
  }, []);

  const emptyTrash = useCallback(() => {
    setTrashItems([]);
  }, []);

  const resetTrash = useCallback(() => {
    setTrashItems(INITIAL_TRASH_ITEMS);
    setRestoredTrashIds([]);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
        return;
      }
      if (e.key === 'Escape' && isSearchOpen) {
        setIsSearchOpen(false);
        return;
      }
      if (!activeWindowId || platform.isMobileViewport || platform.isTabletViewport) return;

      if (e.altKey && e.key === 'ArrowLeft') {
        e.preventDefault();
        snapWindow(activeWindowId, 'left');
      } else if (e.altKey && e.key === 'ArrowRight') {
        e.preventDefault();
        snapWindow(activeWindowId, 'right');
      } else if (e.altKey && e.key === 'ArrowUp') {
        e.preventDefault();
        toggleMaximizeWindow(activeWindowId);
      } else if (e.altKey && e.key.toLowerCase() === 'w') {
        e.preventDefault();
        closeWindow(activeWindowId);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    activeWindowId,
    closeWindow,
    isSearchOpen,
    platform.isMobileViewport,
    platform.isTabletViewport,
    snapWindow,
    toggleMaximizeWindow,
  ]);

  const effectiveMotionDuration = useMemo(() => {
    if (
      preferences.animationIntensity === 'off' ||
      (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
    ) {
      return 0;
    }
    if (preferences.animationIntensity === 'reduced') return 0.1;
    return 0.18;
  }, [preferences.animationIntensity]);

  const value: OSContextValue = {
    preferences,
    updatePreferences,
    resetPreferences,
    platform,
    bootPhase,
    setBootPhase,
    unlockOS,
    lockOS,
    restartOS,
    windows,
    activeWindowId,
    openApp,
    closeWindow,
    focusWindow,
    minimizeWindow,
    toggleMaximizeWindow,
    snapWindow,
    moveWindow,
    resizeWindow,
    notifications,
    addNotification,
    dismissNotification,
    clearNotifications,
    markAllNotificationsRead,
    trashItems,
    restoredTrashIds,
    restoreTrashItem,
    emptyTrash,
    resetTrash,
    isSearchOpen,
    setIsSearchOpen,
    effectiveMotionDuration,
  };

  return <OSContext.Provider value={value}>{children}</OSContext.Provider>;
};

export function useOS(): OSContextValue {
  const ctx = useContext(OSContext);
  if (!ctx) {
    throw new Error('useOS must be used within OSProvider');
  }
  return ctx;
}
