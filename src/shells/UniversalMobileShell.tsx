import React, { useEffect, useState } from 'react';
import { Home, Layers, Terminal, Mail, Grid, ChevronLeft, Lock } from 'lucide-react';
import { APP_LIST, APP_REGISTRY } from '../data/apps';
import { PERSONAL_PROFILE } from '../data/profile';
import { useOS } from '../context/OSContext';
import type { AppId } from '../types/os';
import { WallpaperLayer } from '../components/WallpaperLayer';
import { AppIcon } from '../components/AppIcon';
import { AppContentRenderer } from '../components/AppContentRenderer';

export const UniversalMobileShell: React.FC = () => {
  const { preferences, lockOS } = useOS();
  const [activeApp, setActiveApp] = useState<AppId | null>(null);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="fixed inset-0 flex flex-col overflow-hidden select-none pt-safe pb-safe">
      <WallpaperLayer wallpaperId={preferences.mobileWallpaper} mode={preferences.mode} />

      {/* Compact Top Header (<= 15% cap) */}
      <header className="relative z-30 h-12 px-4 bg-black/55 backdrop-blur-xl border-b border-white/15 flex items-center justify-between text-white shrink-0">
        {activeApp ? (
          <button
            type="button"
            onClick={() => setActiveApp(null)}
            className="inline-flex items-center gap-1.5 min-h-[44px] text-xs font-medium text-emerald-300 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Launcher</span>
          </button>
        ) : (
          <span className="font-display text-sm font-semibold tracking-tight">NILESH OS</span>
        )}

        <span className="text-xs font-medium truncate">
          {activeApp ? APP_REGISTRY[activeApp].title : PERSONAL_PROFILE.name}
        </span>

        <div className="flex items-center gap-2 text-xs tabular-nums">
          <span>{now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
          <button
            type="button"
            onClick={lockOS}
            aria-label="Lock screen"
            className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-20 flex-1 min-h-0 overflow-y-auto os-scroll">
        {activeApp ? (
          <div className="min-h-full bg-white dark:bg-[#050d0a]">
            <AppContentRenderer appId={activeApp} />
          </div>
        ) : (
          <div className="p-4 pb-20 max-w-lg mx-auto space-y-5">
            <div className="p-4 rounded-2xl bg-black/50 backdrop-blur-xl border border-white/15 text-white space-y-1">
              <p className="text-xs text-emerald-300 font-medium">Adaptive Mobile OS</p>
              <h1 className="text-lg font-semibold">{PERSONAL_PROFILE.name}</h1>
              <p className="text-xs text-white/75">{PERSONAL_PROFILE.role}</p>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
              {APP_LIST.map((app) => (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => setActiveApp(app.id)}
                  className="p-2.5 rounded-2xl bg-black/40 backdrop-blur-md border border-white/10 flex flex-col items-center gap-1.5 min-h-[76px] cursor-pointer active:scale-95 transition-transform"
                >
                  <AppIcon appId={app.id} size="md" variant="universal" />
                  <span className="text-[11px] text-white font-medium text-center line-clamp-1">
                    {app.shortTitle}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Bottom Tab Bar */}
      <nav
        aria-label="Mobile Navigation"
        className="relative z-30 h-14 bg-black/75 backdrop-blur-xl border-t border-white/15 grid grid-cols-5 text-white shrink-0"
      >
        {[
          { id: null, label: 'Home', icon: Home },
          { id: 'projects' as AppId, label: 'Projects', icon: Layers },
          { id: 'terminal' as AppId, label: 'Terminal', icon: Terminal },
          { id: 'contact' as AppId, label: 'Contact', icon: Mail },
          { id: 'settings' as AppId, label: 'System', icon: Grid },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeApp === tab.id;
          return (
            <button
              key={tab.label}
              type="button"
              onClick={() => setActiveApp(tab.id)}
              className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium cursor-pointer ${
                active ? 'text-emerald-400' : 'text-white/75'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
