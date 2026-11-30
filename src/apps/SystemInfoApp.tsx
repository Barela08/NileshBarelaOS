import React from 'react';
import { APP_LIST } from '../data/apps';
import { SITE_CONFIG } from '../data/profile';
import { useOS } from '../context/OSContext';
import { getPlatformLabel } from '../utils/platformDetector';

export default function SystemInfoApp() {
  const { platform, preferences, windows } = useOS();

  const reducedMotionOS =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;

  const rows = [
    { label: 'System Name', value: SITE_CONFIG.osName },
    { label: 'Target Address', value: SITE_CONFIG.proposedSubdomain },
    { label: 'Detected Device', value: getPlatformLabel(platform.detectedPlatform, platform.tabletBrand) },
    { label: 'Active Interface', value: getPlatformLabel(platform.activePlatform, platform.tabletBrand) },
    { label: 'Override Mode', value: preferences.experienceOverride },
    {
      label: 'Viewport Dimensions',
      value: `${platform.viewportWidth} × ${platform.viewportHeight} px (${platform.orientation})`,
    },
    { label: 'Pixel Ratio', value: `${dpr}x` },
    { label: 'Touch Input', value: platform.isTouchDevice ? 'Supported' : 'Pointer / Keyboard' },
    { label: 'Theme Mode', value: preferences.mode === 'dark' ? 'Dark (Forest Obsidian)' : 'Light' },
    { label: 'Animation Setting', value: `${preferences.animationIntensity}${reducedMotionOS ? ' (OS Reduced Motion Active)' : ''}` },
    { label: 'Loaded Applications', value: `${APP_LIST.length} modules` },
    { label: 'Open Windows', value: `${windows.length} active` },
  ];

  return (
    <div className="p-5 sm:p-7 space-y-5 text-slate-800 dark:text-emerald-50">
      <div className="flex items-center gap-4 pb-4 border-b border-slate-200 dark:border-emerald-500/15">
        <div className="w-12 h-12 rounded-xl overflow-hidden border border-emerald-500/30 shrink-0 bg-[#081510]">
          <img
            src="/src/assets/images/nilesh_os_emblem_1796072748636.jpg"
            alt="NILESH OS"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <h1 className="text-lg font-semibold text-slate-900 dark:text-white">
            System Information
          </h1>
          <p className="text-xs text-slate-500 dark:text-emerald-200/65">
            Real-time runtime environment & adaptive platform diagnostics
          </p>
        </div>
      </div>

      <div className="divide-y divide-slate-200/70 dark:divide-emerald-500/10 rounded-xl border border-slate-200 dark:border-emerald-500/15 bg-slate-50/70 dark:bg-emerald-950/25">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-4 py-2.5 text-xs"
          >
            <span className="text-slate-500 dark:text-emerald-200/70">{row.label}</span>
            <span className="font-mono font-medium tabular-nums text-slate-900 dark:text-emerald-50 break-all">
              {row.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
