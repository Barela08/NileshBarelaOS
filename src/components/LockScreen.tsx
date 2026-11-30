import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronUp, Fingerprint, ScanFace, LockKeyhole, ArrowRight } from 'lucide-react';
import { useOS } from '../context/OSContext';
import { WallpaperLayer } from './WallpaperLayer';
import { PERSONAL_PROFILE } from '../data/profile';

export const LockScreen: React.FC = () => {
  const { platform, preferences, unlockOS, notifications, effectiveMotionDuration } = useOS();
  const [now, setNow] = useState(() => new Date());
  const [unlockingAnim, setUnlockingAnim] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerUnlock();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const triggerUnlock = () => {
    if (unlockingAnim) return;
    setUnlockingAnim(true);
    setTimeout(() => {
      unlockOS();
      setUnlockingAnim(false);
    }, platform.activePlatform === 'ios' || platform.activePlatform === 'android' ? 320 : 120);
  };

  const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const dateString = now.toLocaleDateString([], {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  const isIOS = platform.activePlatform === 'ios';
  const isAndroid = platform.activePlatform === 'android';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -32 }}
      transition={{ duration: effectiveMotionDuration }}
      drag={platform.isMobileViewport ? 'y' : false}
      dragConstraints={{ top: -180, bottom: 0 }}
      dragElastic={0.18}
      onDragEnd={(_e, info) => {
        if (info.offset.y < -65 || info.velocity.y < -300) {
          triggerUnlock();
        }
      }}
      className="fixed inset-0 z-[900] flex flex-col justify-between text-white select-none overflow-hidden pt-safe pb-safe"
    >
      <WallpaperLayer
        wallpaperId={
          platform.isMobileViewport ? preferences.mobileWallpaper : preferences.desktopWallpaper
        }
        mode="dark"
      />
      <div className="absolute inset-0 bg-black/35 backdrop-blur-sm z-0 pointer-events-none" />

      {/* Top Indicator (Face ID decorative scan on iOS / Lock icon) */}
      <div className="relative z-10 flex flex-col items-center pt-10 sm:pt-14 px-6 text-center">
        {isIOS && (
          <div className="mb-3 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 border border-white/15 backdrop-blur-md">
            <ScanFace
              className={`w-4 h-4 ${
                unlockingAnim ? 'text-emerald-400 scale-110' : 'text-white/85'
              } transition-all`}
            />
            <span className="text-[11px] font-medium text-white/90">
              {unlockingAnim ? 'Face ID Recognized' : 'Nilesh OS'}
            </span>
          </div>
        )}

        {!isIOS && (
          <div className="mb-2 text-emerald-300/85">
            <LockKeyhole className="w-5 h-5 mx-auto" />
          </div>
        )}

        <p className="text-sm sm:text-base font-medium text-emerald-100/85">{dateString}</p>
        <div
          className={`font-display tabular-nums tracking-tight leading-none mt-1 ${
            isIOS ? 'text-7xl font-semibold' : isAndroid ? 'text-6xl font-bold' : 'text-7xl font-semibold'
          }`}
        >
          {timeString}
        </div>
        <p className="mt-2 text-xs text-emerald-200/75">
          {PERSONAL_PROFILE.name} · {PERSONAL_PROFILE.shortRole}
        </p>
      </div>

      {/* Lock Screen Notification Previews */}
      <div className="relative z-10 w-full max-w-md mx-auto px-5 space-y-2.5 my-auto">
        {notifications.slice(0, 2).map((n) => (
          <div
            key={n.id}
            onClick={triggerUnlock}
            className="p-3.5 rounded-2xl bg-black/50 hover:bg-black/60 backdrop-blur-xl border border-white/15 cursor-pointer transition-colors"
          >
            <div className="flex items-center justify-between text-[11px] text-emerald-300/85 mb-0.5">
              <span className="font-semibold">{n.title}</span>
              <span>{n.timestamp}</span>
            </div>
            <p className="text-xs text-white/85 leading-snug">{n.body}</p>
          </div>
        ))}
      </div>

      {/* Bottom Unlock Affordance */}
      <div className="relative z-10 pb-8 sm:pb-10 px-6 flex flex-col items-center gap-3">
        {isAndroid ? (
          <button
            type="button"
            onClick={triggerUnlock}
            aria-label="Unlock Android screen"
            className={`w-16 h-16 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
              unlockingAnim
                ? 'bg-emerald-500 border-emerald-300 text-white scale-105'
                : 'bg-black/45 border-emerald-400/45 text-emerald-300 hover:bg-emerald-500/20'
            } backdrop-blur-md`}
          >
            <Fingerprint className="w-8 h-8" />
          </button>
        ) : null}

        <button
          type="button"
          onClick={triggerUnlock}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/20 text-xs font-medium text-white transition-colors cursor-pointer"
        >
          {platform.isMobileViewport ? (
            <>
              <ChevronUp className="w-4 h-4" />
              <span>{isIOS ? 'Swipe up or tap to unlock' : 'Tap or swipe up to unlock'}</span>
            </>
          ) : (
            <>
              <span>Sign in to NILESH OS</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>

        {isIOS && (
          <div className="w-32 h-1 rounded-full bg-white/60 mt-1" aria-hidden="true" />
        )}
      </div>
    </motion.div>
  );
};
