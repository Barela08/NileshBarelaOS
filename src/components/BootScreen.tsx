import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { useOS } from '../context/OSContext';
import { getPlatformLabel } from '../utils/platformDetector';

export const BootScreen: React.FC = () => {
  const { setBootPhase, platform, effectiveMotionDuration } = useOS();
  const [progress, setProgress] = useState(14);

  useEffect(() => {
    const start = performance.now();
    const duration = 1150;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round(14 + (elapsed / duration) * 86));
      setProgress(pct);
      if (elapsed < duration) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setBootPhase(platform.isMobileViewport ? 'locked' : 'unlocked');
        }, 140);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [platform.isMobileViewport, setBootPhase]);

  const handleSkip = () => {
    setBootPhase(platform.isMobileViewport ? 'locked' : 'unlocked');
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: effectiveMotionDuration }}
      className="fixed inset-0 z-[1000] bg-[#030705] text-emerald-50 flex flex-col items-center justify-center px-6 select-none"
    >
      <div className="w-full max-w-sm flex flex-col items-center text-center space-y-6">
        <div className="w-20 h-20 rounded-2xl overflow-hidden border border-emerald-500/35 shadow-lg shadow-emerald-950/50 bg-[#07140e]">
          <img
            src="/src/assets/images/nilesh_os_emblem_1796072748636.jpg"
            alt="NILESH OS"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-1.5">
          <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
            NILESH OS
          </h1>
          <p className="text-xs text-emerald-300/80">
            Nilesh Barela · HackifyPro · {getPlatformLabel(platform.activePlatform)}
          </p>
        </div>

        {/* Loading Bar */}
        <div className="w-full space-y-2">
          <div className="w-full h-1.5 rounded-full bg-emerald-950 overflow-hidden border border-emerald-500/20">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 transition-[width] duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-[11px] font-mono tabular-nums text-emerald-300/60">
            Initializing workspace · {progress}%
          </p>
        </div>

        <button
          type="button"
          onClick={handleSkip}
          className="px-4 py-2 rounded-lg border border-emerald-500/25 hover:bg-emerald-500/10 text-xs font-medium text-emerald-200 transition-colors cursor-pointer"
        >
          Skip Intro
        </button>
      </div>
    </motion.div>
  );
};
