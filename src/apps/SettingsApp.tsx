import React from 'react';
import { Moon, Sun, Volume2, VolumeX, RotateCcw, Monitor, Smartphone, Tablet } from 'lucide-react';
import { ACCENT_PALETTES, WALLPAPERS } from '../data/apps';
import { useOS } from '../context/OSContext';
import type { AccentId, AnimationIntensity, ExperienceOverride, WallpaperId } from '../types/os';
import { getPlatformLabel } from '../utils/platformDetector';

const EXPERIENCE_OPTIONS: Array<{ value: ExperienceOverride; label: string }> = [
  { value: 'auto', label: 'Automatic (Recommended)' },
  { value: 'windows', label: 'Windows Desktop' },
  { value: 'macos', label: 'macOS Desktop' },
  { value: 'ios', label: 'iOS (iPhone)' },
  { value: 'android', label: 'Android Phone' },
  { value: 'tablet', label: 'Tablet OS' },
];

export default function SettingsApp() {
  const {
    preferences,
    updatePreferences,
    resetPreferences,
    platform,
    lockOS,
    restartOS,
    addNotification,
  } = useOS();

  return (
    <div className="p-5 sm:p-7 space-y-6 text-slate-800 dark:text-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-white/10">
        <div>
          <h1 className="text-xl font-semibold text-slate-900 dark:text-white">Settings</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Preferences are saved automatically in your browser
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            resetPreferences();
            addNotification('Settings Reset', 'Restored default NILESH OS preferences.', 'settings');
          }}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-white/15 hover:bg-slate-100 dark:hover:bg-white/5 text-xs font-medium transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Defaults</span>
        </button>
      </div>

      {/* Theme Mode */}
      <section className="space-y-2.5">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Appearance</h2>
        <div className="grid grid-cols-2 gap-3 max-w-md">
          <button
            type="button"
            onClick={() => updatePreferences({ mode: 'dark' })}
            className={`flex items-center gap-2.5 p-3 rounded-xl border text-left transition-colors cursor-pointer ${
              preferences.mode === 'dark'
                ? 'bg-emerald-500/10 border-emerald-500 text-emerald-700 dark:text-emerald-300'
                : 'bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10'
            }`}
          >
            <Moon className="w-4 h-4 shrink-0" />
            <div>
              <p className="text-xs font-semibold">Dark Mode</p>
              <p className="text-[11px] opacity-75">Low-glare forest slate</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => updatePreferences({ mode: 'light' })}
            className={`flex items-center gap-2.5 p-3 rounded-xl border text-left transition-colors cursor-pointer ${
              preferences.mode === 'light'
                ? 'bg-emerald-500/10 border-emerald-500 text-emerald-700 dark:text-emerald-300'
                : 'bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10'
            }`}
          >
            <Sun className="w-4 h-4 shrink-0" />
            <div>
              <p className="text-xs font-semibold">Light Mode</p>
              <p className="text-[11px] opacity-75">Daylight clarity</p>
            </div>
          </button>
        </div>
      </section>

      {/* Accent Color */}
      <section className="space-y-2.5">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Accent Color</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {(Object.keys(ACCENT_PALETTES) as AccentId[]).map((id) => {
            const palette = ACCENT_PALETTES[id];
            const active = preferences.accent === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => updatePreferences({ accent: id })}
                className={`flex items-center gap-2.5 p-3 rounded-xl border text-left cursor-pointer transition-colors ${
                  active
                    ? 'border-emerald-500 bg-emerald-500/10'
                    : 'border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5'
                }`}
              >
                <span
                  className="w-4 h-4 rounded-full shrink-0 border border-white/20"
                  style={{ backgroundColor: palette.primary }}
                />
                <span className="text-xs font-medium truncate">{palette.name}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Wallpaper Selection */}
      <section className="space-y-2.5">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Desktop & Mobile Backdrop</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {(Object.keys(WALLPAPERS) as WallpaperId[]).map((id) => {
            const wp = WALLPAPERS[id];
            const currentId = platform.isMobileViewport
              ? preferences.mobileWallpaper
              : preferences.desktopWallpaper;
            const active = currentId === id;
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
                className={`p-3 rounded-xl border text-left cursor-pointer transition-colors ${
                  active
                    ? 'border-emerald-500 bg-emerald-500/10'
                    : 'border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5'
                }`}
              >
                <p className="text-xs font-semibold text-slate-900 dark:text-white">{wp.name}</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {wp.description}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Audio, Animation & Session Controls */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-200 dark:border-white/10">
        <div className="space-y-2">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
            Animation Intensity
          </h2>
          <div className="flex items-center gap-1.5 p-1 rounded-lg bg-slate-100 dark:bg-white/5 w-fit">
            {(['full', 'reduced', 'off'] as AnimationIntensity[]).map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => updatePreferences({ animationIntensity: level })}
                className={`px-3 py-1.5 rounded-md text-xs font-medium capitalize cursor-pointer ${
                  preferences.animationIntensity === level
                    ? 'bg-white dark:bg-emerald-600 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2.5">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
            Audio & Session
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => updatePreferences({ soundEnabled: !preferences.soundEnabled })}
              className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-medium cursor-pointer ${
                preferences.soundEnabled
                  ? 'border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                  : 'border-slate-200 dark:border-white/15'
              }`}
            >
              {preferences.soundEnabled ? (
                <Volume2 className="w-3.5 h-3.5" />
              ) : (
                <VolumeX className="w-3.5 h-3.5" />
              )}
              <span>Sound Effects: {preferences.soundEnabled ? 'On' : 'Off'}</span>
            </button>

            <button
              type="button"
              onClick={lockOS}
              className="px-3 py-2 rounded-lg border border-slate-200 dark:border-white/15 hover:bg-slate-100 dark:hover:bg-white/5 text-xs font-medium cursor-pointer"
            >
              Lock Screen
            </button>

            <button
              type="button"
              onClick={restartOS}
              className="px-3 py-2 rounded-lg border border-slate-200 dark:border-white/15 hover:bg-slate-100 dark:hover:bg-white/5 text-xs font-medium cursor-pointer"
            >
              Replay Boot Sequence
            </button>
          </div>
        </div>
      </section>

      {/* Adaptive Environment Info & Optional Inspection Mode */}
      <section className="space-y-2.5 pt-2 border-t border-slate-200 dark:border-white/10">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
              Environment Mode
            </h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Automatically detected: {getPlatformLabel(platform.detectedPlatform, platform.tabletBrand)}
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {EXPERIENCE_OPTIONS.map((opt) => {
            const active = preferences.experienceOverride === opt.value;
            const isMob = opt.value === 'ios' || opt.value === 'android';
            const isTab = opt.value === 'tablet';
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => updatePreferences({ experienceOverride: opt.value })}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-medium cursor-pointer transition-colors ${
                  active
                    ? 'border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                    : 'border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5'
                }`}
              >
                {isMob ? (
                  <Smartphone className="w-3.5 h-3.5 shrink-0" />
                ) : isTab ? (
                  <Tablet className="w-3.5 h-3.5 shrink-0" />
                ) : (
                  <Monitor className="w-3.5 h-3.5 shrink-0" />
                )}
                <span className="truncate">{opt.label}</span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
