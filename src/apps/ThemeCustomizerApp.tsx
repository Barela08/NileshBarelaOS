import React from 'react';
import { ACCENT_PALETTES, WALLPAPERS } from '../data/apps';
import { useOS } from '../context/OSContext';
import type { AccentId, WallpaperId } from '../types/os';

export default function ThemeCustomizerApp() {
  const { preferences, updatePreferences, platform } = useOS();

  const activeWallpaper = platform.isMobileViewport
    ? preferences.mobileWallpaper
    : preferences.desktopWallpaper;

  return (
    <div className="p-5 sm:p-7 space-y-6 text-slate-800 dark:text-emerald-50">
      <div className="space-y-1">
        <h1 className="text-xl font-semibold text-slate-900 dark:text-white">Theme Customizer</h1>
        <p className="text-xs text-slate-500 dark:text-emerald-200/65">
          Live visual studio for wallpapers, surface contrast, and accent highlights
        </p>
      </div>

      {/* Live Preview Banner */}
      <div className="relative h-36 rounded-2xl overflow-hidden border border-slate-200 dark:border-emerald-500/25 flex items-end p-4 bg-[#06120c]">
        {WALLPAPERS[activeWallpaper]?.imagePath && (
          <img
            src={WALLPAPERS[activeWallpaper].imagePath}
            alt=""
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover opacity-80"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
        <div className="relative z-10 flex items-center justify-between w-full gap-4">
          <div>
            <p className="text-xs text-emerald-300 font-medium">
              Active Surface · {preferences.mode === 'dark' ? 'Dark' : 'Light'}
            </p>
            <p className="text-base font-semibold text-white">
              {WALLPAPERS[activeWallpaper]?.name}
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              updatePreferences({ mode: preferences.mode === 'dark' ? 'light' : 'dark' })
            }
            className="px-3.5 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 backdrop-blur-md text-white text-xs font-medium border border-white/20 cursor-pointer"
          >
            Toggle {preferences.mode === 'dark' ? 'Light' : 'Dark'}
          </button>
        </div>
      </div>

      {/* Wallpapers */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
          Select Backdrop ({platform.isMobileViewport ? 'Mobile' : 'Desktop'})
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {(Object.keys(WALLPAPERS) as WallpaperId[]).map((id) => {
            const wp = WALLPAPERS[id];
            const selected = activeWallpaper === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() =>
                  updatePreferences(
                    platform.isMobileViewport
                      ? { mobileWallpaper: id }
                      : { desktopWallpaper: id }
                  )
                }
                className={`group rounded-xl overflow-hidden border text-left transition-all cursor-pointer ${
                  selected
                    ? 'border-emerald-500 ring-2 ring-emerald-500/30'
                    : 'border-slate-200 dark:border-emerald-500/15'
                }`}
              >
                <div className="h-24 bg-[#07140e] relative overflow-hidden">
                  {wp.imagePath ? (
                    <img
                      src={wp.imagePath}
                      alt={wp.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div
                      className="w-full h-full"
                      style={{
                        background:
                          id === 'obsidian-grid'
                            ? 'radial-gradient(circle at 30% 30%, rgba(16,185,129,0.28), #040806)'
                            : 'linear-gradient(135deg, #064e3b 0%, #040806 50%, #0e7490 100%)',
                      }}
                    />
                  )}
                </div>
                <div className="p-3 bg-slate-50 dark:bg-emerald-950/35">
                  <p className="text-xs font-semibold text-slate-900 dark:text-white">{wp.name}</p>
                  <p className="text-[11px] text-slate-500 dark:text-emerald-200/65 mt-0.5">
                    {wp.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Accent Selection */}
      <section className="space-y-2.5">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-white">System Accent</h2>
        <div className="flex flex-wrap gap-2.5">
          {(Object.keys(ACCENT_PALETTES) as AccentId[]).map((id) => {
            const p = ACCENT_PALETTES[id];
            const active = preferences.accent === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => updatePreferences({ accent: id })}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border text-xs font-medium cursor-pointer ${
                  active
                    ? 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-200'
                    : 'border-slate-200 dark:border-emerald-500/20'
                }`}
              >
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: p.primary }}
                />
                <span>{p.name}</span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
