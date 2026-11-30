import React, { useState } from 'react';
import { X, Maximize2 } from 'lucide-react';

interface GalleryAsset {
  id: string;
  title: string;
  category: string;
  caption: string;
  imagePath: string;
}

const GALLERY_ASSETS: GalleryAsset[] = [
  {
    id: 'studio-workstation',
    title: 'HackifyPro Engineering Studio',
    category: 'Workspace Visual',
    caption: 'Visual artwork representing HackifyPro full-stack and automation engineering.',
    imagePath: '/src/assets/images/hackifypro_workspace_studio_1796072748040.jpg',
  },
  {
    id: 'os-emblem',
    title: 'NILESH OS Hardware Emblem',
    category: 'Brand Identity',
    caption: 'Precision milled titanium and emerald glass identity mark for NILESH OS.',
    imagePath: '/src/assets/images/nilesh_os_emblem_1796072748636.jpg',
  },
  {
    id: 'emerald-horizon',
    title: 'Emerald Horizon Backdrop',
    category: 'Desktop Wallpaper',
    caption: 'Custom forest-green and obsidian desktop environment wallpaper.',
    imagePath: '/src/assets/images/wallpaper_emerald_horizon_1796072747044.jpg',
  },
  {
    id: 'canopy-silk',
    title: 'Canopy Silk Mobile Backdrop',
    category: 'Mobile Wallpaper',
    caption: 'Vertical silk ribbon backdrop crafted for iOS and Android adaptive shells.',
    imagePath: '/src/assets/images/wallpaper_mobile_canopy_1796072746840.jpg',
  },
];

export default function GalleryApp() {
  const [lightbox, setLightbox] = useState<GalleryAsset | null>(null);

  return (
    <div className="p-5 sm:p-7 space-y-5 text-slate-800 dark:text-emerald-50">
      <div className="space-y-1">
        <h1 className="text-xl font-semibold text-slate-900 dark:text-white">
          Visual Gallery & Studio Assets
        </h1>
        <p className="text-xs text-slate-500 dark:text-emerald-200/65">
          Authentic NILESH OS and HackifyPro visual assets. No unverified third-party certificates are fabricated here.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {GALLERY_ASSETS.map((asset) => (
          <button
            key={asset.id}
            type="button"
            onClick={() => setLightbox(asset)}
            className="group rounded-2xl overflow-hidden border border-slate-200 dark:border-emerald-500/20 bg-slate-50 dark:bg-emerald-950/30 text-left cursor-pointer transition-colors hover:border-emerald-500/45"
          >
            <div className="aspect-[16/10] bg-[#07120d] relative overflow-hidden">
              <img
                src={asset.imagePath}
                alt={asset.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-3.5 h-3.5" />
              </div>
            </div>
            <div className="p-3.5 space-y-1">
              <p className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                {asset.category}
              </p>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">{asset.title}</p>
              <p className="text-xs text-slate-600 dark:text-emerald-200/70">{asset.caption}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[999] bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <div
            className="max-w-3xl w-full rounded-2xl overflow-hidden bg-[#07120d] border border-emerald-500/30 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-emerald-500/20">
              <div>
                <p className="text-sm font-semibold text-white">{lightbox.title}</p>
                <p className="text-xs text-emerald-300/80">{lightbox.category}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close lightbox"
                className="p-2 rounded-lg text-emerald-100 hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="max-h-[70vh] overflow-hidden bg-black flex items-center justify-center">
              <img
                src={lightbox.imagePath}
                alt={lightbox.title}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>
            <p className="px-4 py-3 text-xs text-emerald-100/80">{lightbox.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
}
