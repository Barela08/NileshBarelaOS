import React, { useState } from 'react';
import { WALLPAPERS } from '../data/apps';
import type { ThemeMode, WallpaperId } from '../types/os';

interface WallpaperLayerProps {
  wallpaperId: WallpaperId;
  mode: ThemeMode;
}

export const WallpaperLayer: React.FC<WallpaperLayerProps> = ({ wallpaperId, mode }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const wallpaper = WALLPAPERS[wallpaperId] || WALLPAPERS['emerald-horizon'];
  const isDark = mode === 'dark';

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none">
      {wallpaper.kind === 'image' && wallpaper.imagePath && !imgFailed ? (
        <>
          <img
            src={wallpaper.imagePath}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className={`w-full h-full object-cover ${
              isDark ? 'opacity-90 brightness-95' : 'opacity-20 brightness-125 saturate-50'
            }`}
          />
          <div
            className={`absolute inset-0 ${
              isDark
                ? 'bg-gradient-to-b from-black/25 via-transparent to-black/40'
                : 'bg-gradient-to-br from-[#eef4f1]/85 via-[#f5f8f6]/80 to-[#e6efea]/90'
            }`}
          />
        </>
      ) : wallpaperId === 'obsidian-grid' ? (
        <div
          className={`w-full h-full ${isDark ? 'bg-[#090d0b]' : 'bg-[#f1f5f3]'}`}
          style={{
            backgroundImage: isDark
              ? 'radial-gradient(circle at 25% 20%, rgba(16,185,129,0.10), transparent 50%), radial-gradient(circle at 80% 80%, rgba(8,145,178,0.08), transparent 50%)'
              : 'radial-gradient(circle at 25% 20%, rgba(16,185,129,0.12), transparent 50%), radial-gradient(circle at 80% 80%, rgba(8,145,178,0.10), transparent 50%)',
          }}
        />
      ) : (
        <div
          className={`w-full h-full ${isDark ? 'bg-[#07110d]' : 'bg-[#edf5f0]'}`}
          style={{
            backgroundImage: isDark
              ? 'radial-gradient(ellipse at 20% 20%, rgba(6,78,59,0.42) 0%, transparent 55%), radial-gradient(ellipse at 82% 78%, rgba(14,116,144,0.22) 0%, transparent 55%)'
              : 'radial-gradient(ellipse at 20% 20%, rgba(16,185,129,0.18) 0%, transparent 55%), radial-gradient(ellipse at 82% 78%, rgba(8,145,178,0.14) 0%, transparent 55%)',
          }}
        />
      )}
    </div>
  );
};
