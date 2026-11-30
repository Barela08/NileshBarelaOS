import React, { useId } from 'react';
import type { AppId } from '../types/os';

interface AppIconProps {
  appId: AppId;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'windows' | 'macos' | 'ios' | 'android' | 'tablet' | 'universal';
  className?: string;
}

const SIZE_PX: Record<NonNullable<AppIconProps['size']>, string> = {
  xs: 'w-4 h-4',
  sm: 'w-7 h-7',
  md: 'w-10 h-10',
  lg: 'w-12 h-12',
  xl: 'w-14 h-14',
};

export const AppIcon: React.FC<AppIconProps> = ({
  appId,
  size = 'md',
  variant = 'windows',
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const dims = SIZE_PX[size];

  const isMacOrApple = variant === 'macos' || variant === 'ios' || variant === 'tablet';
  const radiusClass =
    variant === 'ios' || variant === 'tablet'
      ? 'rounded-[22.5%]'
      : variant === 'android'
        ? 'rounded-full'
        : variant === 'macos'
          ? 'rounded-[22%]'
          : 'rounded-[8px]';

  // Folder (Explorer) and Trash look even more realistic when rendered as native silhouette icons on desktop
  const isUnboxedSilhouette =
    (variant === 'windows' || variant === 'macos') &&
    (appId === 'explorer' || appId === 'trash') &&
    (size === 'lg' || size === 'xl' || size === 'md');

  const renderGlyph = () => {
    switch (appId) {
      case 'explorer':
        if (variant === 'macos') {
          // Authentic macOS Finder smiling face icon
          return (
            <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
              <defs>
                <linearGradient id={`fL-${uid}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#60a5fa" />
                  <stop offset="100%" stopColor="#2563eb" />
                </linearGradient>
                <linearGradient id={`fR-${uid}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#e2e8f0" />
                  <stop offset="100%" stopColor="#cbd5e1" />
                </linearGradient>
              </defs>
              <rect width="64" height="64" fill={`url(#fR-${uid})`} />
              <path d="M0 0 H35 C29 18 28 34 34 37 H25 C25 46 27 56 32 64 H0 Z" fill={`url(#fL-${uid})`} />
              <path d="M35 0 C29 18 28 34 34 37 H25 C25 46 27 56 32 64" fill="none" stroke="#1e3a8a" strokeOpacity="0.22" strokeWidth="1.5" />
              <rect x="17" y="18" width="4" height="9" rx="2" fill="#0f172a" />
              <rect x="43" y="18" width="4" height="9" rx="2" fill="#0f172a" />
              <path d="M16 42 C24 50 40 50 48 42" fill="none" stroke="#0f172a" strokeWidth="3.2" strokeLinecap="round" />
            </svg>
          );
        }
        // Authentic Windows 11 / iOS layered Folder icon
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full drop-shadow-sm" aria-hidden="true">
            <defs>
              <linearGradient id={`fldBack-${uid}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#d97706" />
              </linearGradient>
              <linearGradient id={`fldFront-${uid}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fde047" />
                <stop offset="100%" stopColor="#f59e0b" />
              </linearGradient>
            </defs>
            <path
              d="M6 15 C6 11.7 8.7 9 12 9 H24 C26.2 9 28 10.2 29.5 12 L32 15 H52 C55.3 15 58 17.7 58 21 V26 H6 Z"
              fill={`url(#fldBack-${uid})`}
            />
            <rect x="10" y="18" width="44" height="6" rx="2" fill="#ffffff" fillOpacity="0.85" />
            <rect x="6" y="21" width="52" height="34" rx="5" fill={`url(#fldFront-${uid})`} />
            <path d="M6 26 H58" stroke="#fef08a" strokeOpacity="0.7" strokeWidth="1.2" />
          </svg>
        );

      case 'browser':
        // Safari / modern compass browser icon
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id={`brBg-${uid}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#1d4ed8" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" fill="#f8fafc" />
            <circle cx="32" cy="32" r="26" fill={`url(#brBg-${uid})`} />
            <circle cx="32" cy="32" r="22" fill="none" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="2 3" />
            <polygon points="32,14 37,32 32,32" fill="#ef4444" />
            <polygon points="32,14 27,32 32,32" fill="#dc2626" />
            <polygon points="32,50 37,32 32,32" fill="#f8fafc" />
            <polygon points="32,50 27,32 32,32" fill="#cbd5e1" />
            <circle cx="32" cy="32" r="2.6" fill="#ffffff" />
          </svg>
        );

      case 'terminal':
        // Authentic dark macOS/Windows Terminal app icon
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id={`trmFrame-${uid}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#e2e8f0" />
                <stop offset="100%" stopColor="#94a3b8" />
              </linearGradient>
              <linearGradient id={`trmIn-${uid}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#18181b" />
                <stop offset="100%" stopColor="#09090b" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" fill={`url(#trmFrame-${uid})`} />
            <rect x="5" y="5" width="54" height="54" rx="10" fill={`url(#trmIn-${uid})`} />
            <path d="M16 21 L26 28 L16 35" fill="none" stroke="#f8fafc" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="29" y="33" width="14" height="3.8" rx="1.5" fill="#22c55e" />
          </svg>
        );

      case 'settings':
        // Precision brushed metallic gear icon
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id={`stBg-${uid}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>
              <linearGradient id={`stGear-${uid}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f8fafc" />
                <stop offset="100%" stopColor="#cbd5e1" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" fill={`url(#stBg-${uid})`} />
            <g transform="translate(32 32)">
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                <rect
                  key={deg}
                  x="-4"
                  y="-22"
                  width="8"
                  height="10"
                  rx="2"
                  fill={`url(#stGear-${uid})`}
                  transform={`rotate(${deg})`}
                />
              ))}
              <circle r="15.5" fill={`url(#stGear-${uid})`} />
              <circle r="7.5" fill="#334155" />
              <circle r="11" fill="none" stroke="#94a3b8" strokeWidth="1.2" />
            </g>
          </svg>
        );

      case 'trash':
        // Realistic translucent/metallic wastebasket bin
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full drop-shadow-sm" aria-hidden="true">
            <defs>
              <linearGradient id={`trBody-${uid}`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#94a3b8" />
                <stop offset="50%" stopColor="#e2e8f0" />
                <stop offset="100%" stopColor="#64748b" />
              </linearGradient>
            </defs>
            <rect x="23" y="8" width="18" height="5" rx="2.5" fill="#94a3b8" />
            <rect x="12" y="12" width="40" height="6" rx="3" fill="#cbd5e1" />
            <path d="M16 18 L20 55 C20.3 56.8 21.8 58 23.6 58 H40.4 C42.2 58 43.7 56.8 44 55 L48 18 Z" fill={`url(#trBody-${uid})`} />
            <line x1="25" y1="24" x2="26" y2="50" stroke="#475569" strokeOpacity="0.45" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="32" y1="24" x2="32" y2="50" stroke="#475569" strokeOpacity="0.45" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="39" y1="24" x2="38" y2="50" stroke="#475569" strokeOpacity="0.45" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        );

      case 'contact':
        // Authentic Mail app icon (clean envelope on sky gradient)
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id={`mlBg-${uid}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#0284c7" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" fill={`url(#mlBg-${uid})`} />
            <rect x="11" y="18" width="42" height="28" rx="4" fill="#ffffff" />
            <path d="M12 19 L32 34 L52 19" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinejoin="round" />
            <path d="M12 45 L25 32 M52 45 L39 32" fill="none" stroke="#cbd5e1" strokeWidth="1.6" />
          </svg>
        );

      case 'resume':
        // Classic Apple Notes / Document sheet icon
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <rect width="64" height="64" fill="#f8fafc" />
            <rect width="64" height="17" fill="#f59e0b" />
            <line x1="0" y1="17" x2="64" y2="17" stroke="#d97706" strokeOpacity="0.35" strokeWidth="1.5" />
            <line x1="12" y1="28" x2="52" y2="28" stroke="#cbd5e1" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="12" y1="38" x2="46" y2="38" stroke="#cbd5e1" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="12" y1="48" x2="38" y2="48" stroke="#cbd5e1" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        );

      case 'about':
        // Clean Contacts / Profile Card icon
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id={`abBg-${uid}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#047857" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" fill={`url(#abBg-${uid})`} />
            <circle cx="32" cy="24" r="10" fill="#ffffff" />
            <path d="M15 52 C15 41 22.5 36 32 36 C41.5 36 49 41 49 52 Z" fill="#ffffff" fillOpacity="0.92" />
          </svg>
        );

      case 'projects':
        // Layered Project Workspace / App Store-like architectural blueprint icon
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id={`pjBg-${uid}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2563eb" />
                <stop offset="100%" stopColor="#1e3a8a" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" fill={`url(#pjBg-${uid})`} />
            <rect x="13" y="15" width="38" height="10" rx="3" fill="#ffffff" fillOpacity="0.3" />
            <rect x="13" y="27" width="38" height="10" rx="3" fill="#ffffff" fillOpacity="0.6" />
            <rect x="13" y="39" width="38" height="10" rx="3" fill="#ffffff" />
            <circle cx="20" cy="44" r="2" fill="#1e3a8a" />
          </svg>
        );

      case 'hackifypro':
        // HackifyPro brand studio icon (hexagonal precision emblem)
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id={`hpBg-${uid}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0f172a" />
                <stop offset="100%" stopColor="#064e3b" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" fill={`url(#hpBg-${uid})`} />
            <polygon
              points="32,11 50,21.5 50,42.5 32,53 14,42.5 14,21.5"
              fill="none"
              stroke="#10b981"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path d="M24 23 V41 M40 23 V41 M24 32 H40" stroke="#ffffff" strokeWidth="3.8" strokeLinecap="round" />
          </svg>
        );

      case 'skills':
        // Clean developer/engineering processor chip icon
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <rect width="64" height="64" fill="#1e293b" />
            <rect x="16" y="16" width="32" height="32" rx="6" fill="#334155" stroke="#94a3b8" strokeWidth="2" />
            <rect x="24" y="24" width="16" height="16" rx="2.5" fill="#10b981" />
            <path d="M24 10 V16 M32 10 V16 M40 10 V16 M24 48 V54 M32 48 V54 M40 48 V54 M10 24 H16 M10 32 H16 M10 40 H16 M48 24 H54 M48 32 H54 M48 40 H54" stroke="#cbd5e1" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        );

      case 'theme':
        // Color swatch fan / Photos-style crisp palette icon
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <rect width="64" height="64" fill="#f8fafc" />
            <rect x="12" y="14" width="16" height="36" rx="4" fill="#0f766e" transform="rotate(-14 20 32)" />
            <rect x="24" y="14" width="16" height="36" rx="4" fill="#0284c7" />
            <rect x="36" y="14" width="16" height="36" rx="4" fill="#10b981" transform="rotate(14 44 32)" />
          </svg>
        );

      case 'sysinfo':
        // System monitor / Activity pulse graph
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <rect width="64" height="64" fill="#0f172a" />
            <rect x="10" y="14" width="44" height="36" rx="5" fill="#1e293b" stroke="#334155" strokeWidth="1.5" />
            <polyline
              points="14,35 23,35 28,22 35,42 41,30 50,30"
              fill="none"
              stroke="#22c55e"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        );

      case 'gallery':
        // Clean landscape photo frame (Apple Photos / Windows Photos style)
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id={`glSky-${uid}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#e0f2fe" />
                <stop offset="100%" stopColor="#bae6fd" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" fill="#ffffff" />
            <rect x="8" y="10" width="48" height="44" rx="5" fill={`url(#glSky-${uid})`} />
            <circle cx="22" cy="24" r="5" fill="#f59e0b" />
            <path d="M8 46 L24 30 L37 42 L45 34 L56 46 V50 C56 52.2 54.2 54 52 54 H12 C9.8 54 8 52.2 8 50 Z" fill="#0f766e" />
          </svg>
        );
    }
  };

  if (isUnboxedSilhouette) {
    return (
      <div className={`${dims} shrink-0 select-none flex items-center justify-center ${className}`}>
        {renderGlyph()}
      </div>
    );
  }

  return (
    <div
      className={`${dims} ${radiusClass} overflow-hidden shrink-0 select-none ${
        isMacOrApple
          ? 'shadow-[0_4px_12px_rgba(0,0,0,0.32)] ring-1 ring-black/15 dark:ring-white/15'
          : 'shadow-[0_2px_8px_rgba(0,0,0,0.28)] ring-1 ring-black/10 dark:ring-white/10'
      } ${className}`}
    >
      {renderGlyph()}
    </div>
  );
};
