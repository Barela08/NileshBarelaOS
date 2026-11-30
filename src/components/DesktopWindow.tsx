import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  Minus,
  Square,
  Copy,
  X,
  PanelLeft,
  PanelRight,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import type { WindowSnap, WindowState } from '../types/os';
import { useOS } from '../context/OSContext';
import { AppIcon } from './AppIcon';
import { AppContentRenderer } from './AppContentRenderer';

interface DesktopWindowProps {
  win: WindowState;
  shellStyle: 'windows' | 'macos';
}

export const DesktopWindow: React.FC<DesktopWindowProps> = ({ win, shellStyle }) => {
  const {
    activeWindowId,
    focusWindow,
    closeWindow,
    minimizeWindow,
    toggleMaximizeWindow,
    snapWindow,
    moveWindow,
    resizeWindow,
    effectiveMotionDuration,
  } = useOS();

  const [snapPreview, setSnapPreview] = useState<'none' | 'left' | 'right' | 'top'>('none');
  const [showSnapMenu, setShowSnapMenu] = useState(false);
  const dragRef = useRef<{
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  const resizeRef = useRef<{
    startX: number;
    startY: number;
    origW: number;
    origH: number;
  } | null>(null);

  const isActive = activeWindowId === win.id;
  const topOffset = shellStyle === 'macos' ? 28 : 0;
  const bottomReserved = shellStyle === 'macos' ? 76 : 48;

  const startDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button, [data-window-controls]')) return;
    if (e.button !== 0) return;
    focusWindow(win.id);

    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: win.x,
      origY: win.y,
    };

    const onMove = (ev: PointerEvent) => {
      if (!dragRef.current) return;
      const dx = ev.clientX - dragRef.current.startX;
      const dy = ev.clientY - dragRef.current.startY;
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      if (ev.clientX <= 16) {
        setSnapPreview('left');
      } else if (ev.clientX >= vw - 16) {
        setSnapPreview('right');
      } else if (ev.clientY <= topOffset + 12) {
        setSnapPreview('top');
      } else {
        setSnapPreview('none');
      }

      if (!win.isMaximized && win.snap === 'none') {
        const nextX = Math.max(-win.width + 140, Math.min(vw - 140, dragRef.current.origX + dx));
        const nextY = Math.max(topOffset, Math.min(vh - bottomReserved - 40, dragRef.current.origY + dy));
        moveWindow(win.id, nextX, nextY);
      }
    };

    const onUp = (ev: PointerEvent) => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      const vw = window.innerWidth;
      if (ev.clientX <= 16) {
        snapWindow(win.id, 'left');
      } else if (ev.clientX >= vw - 16) {
        snapWindow(win.id, 'right');
      } else if (ev.clientY <= topOffset + 12 && !win.isMaximized) {
        toggleMaximizeWindow(win.id);
      }
      setSnapPreview('none');
      dragRef.current = null;
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const startResize = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (e.button !== 0 || win.isMaximized) return;
    focusWindow(win.id);

    resizeRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origW: win.width,
      origH: win.height,
    };

    const onMove = (ev: PointerEvent) => {
      if (!resizeRef.current) return;
      const dx = ev.clientX - resizeRef.current.startX;
      const dy = ev.clientY - resizeRef.current.startY;
      resizeWindow(win.id, resizeRef.current.origW + dx, resizeRef.current.origH + dy);
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      resizeRef.current = null;
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  if (win.isMinimized) {
    return null;
  }

  const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800;

  let styleObj: React.CSSProperties;
  if (win.isMaximized) {
    styleObj = {
      left: 0,
      top: topOffset,
      width: '100%',
      height: `calc(100% - ${topOffset + bottomReserved}px)`,
      zIndex: win.zIndex,
    };
  } else if (win.snap === 'left') {
    styleObj = {
      left: 8,
      top: topOffset + 8,
      width: 'calc(50% - 12px)',
      height: `calc(100% - ${topOffset + bottomReserved + 16}px)`,
      zIndex: win.zIndex,
    };
  } else if (win.snap === 'right') {
    styleObj = {
      left: 'calc(50% + 4px)',
      top: topOffset + 8,
      width: 'calc(50% - 12px)',
      height: `calc(100% - ${topOffset + bottomReserved + 16}px)`,
      zIndex: win.zIndex,
    };
  } else {
    const safeWidth = Math.min(win.width, Math.max(320, vw - 16));
    const safeHeight = Math.min(win.height, Math.max(260, vh - topOffset - bottomReserved - 12));
    const safeX = Math.max(8, Math.min(vw - safeWidth - 8, win.x));
    const safeY = Math.max(topOffset + 4, Math.min(vh - bottomReserved - 44, win.y));
    styleObj = {
      left: safeX,
      top: safeY,
      width: safeWidth,
      height: safeHeight,
      zIndex: win.zIndex,
    };
  }

  const handleSnapOption = (snap: WindowSnap) => {
    snapWindow(win.id, snap);
    setShowSnapMenu(false);
  };

  const stopBtnDown = (e: React.PointerEvent) => {
    e.stopPropagation();
  };

  return (
    <>
      {snapPreview !== 'none' && (
        <div
          className="fixed z-[95] rounded-2xl border-2 border-emerald-400/60 bg-emerald-500/15 backdrop-blur-sm pointer-events-none transition-all"
          style={
            snapPreview === 'left'
              ? { left: 8, top: topOffset + 8, width: 'calc(50% - 12px)', bottom: bottomReserved + 8 }
              : snapPreview === 'right'
                ? { left: 'calc(50% + 4px)', top: topOffset + 8, width: 'calc(50% - 12px)', bottom: bottomReserved + 8 }
                : { left: 8, top: topOffset + 8, right: 8, bottom: bottomReserved + 8 }
          }
        />
      )}

      <motion.section
        role="dialog"
        aria-label={win.title}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: effectiveMotionDuration }}
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest('[data-window-controls]')) return;
          focusWindow(win.id);
        }}
        style={styleObj}
        className={`fixed flex flex-col overflow-hidden transition-[box-shadow,border-color] duration-150 ${
          shellStyle === 'macos' ? 'rounded-xl' : 'rounded-lg'
        } ${
          isActive
            ? 'border border-slate-300/80 dark:border-white/15 shadow-[0_22px_60px_-15px_rgba(0,0,0,0.55)]'
            : 'border border-slate-300/50 dark:border-white/10 shadow-lg shadow-black/25'
        } bg-white/95 dark:bg-[#0c1411]/95 backdrop-blur-xl`}
      >
        {/* Title Bar */}
        <header
          onPointerDown={startDrag}
          onDoubleClick={() => toggleMaximizeWindow(win.id)}
          className={`h-10 flex items-center justify-between gap-2 select-none shrink-0 border-b ${
            shellStyle === 'macos' ? 'px-3.5' : 'pl-3 pr-0'
          } ${
            isActive
              ? 'bg-slate-100/95 dark:bg-[#111c17] border-slate-200 dark:border-white/10'
              : 'bg-slate-100/70 dark:bg-[#0d1612] border-slate-200/70 dark:border-white/5'
          } cursor-grab active:cursor-grabbing`}
        >
          {shellStyle === 'macos' ? (
            <>
              {/* macOS Traffic Lights: Close (Red), Minimize (Yellow), Fullscreen/Zoom (Green) */}
              <div
                data-window-controls
                onPointerDown={stopBtnDown}
                className="flex items-center gap-2 shrink-0 group/lights"
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    closeWindow(win.id);
                  }}
                  title="Close"
                  aria-label={`Close ${win.title}`}
                  className="w-3.5 h-3.5 rounded-full bg-[#ff5f57] hover:brightness-105 border border-black/20 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-2.5 h-2.5 text-black/75 opacity-60 group-hover/lights:opacity-100 transition-opacity" strokeWidth={2.5} />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    minimizeWindow(win.id);
                  }}
                  title="Minimize"
                  aria-label={`Minimize ${win.title}`}
                  className="w-3.5 h-3.5 rounded-full bg-[#febc2e] hover:brightness-105 border border-black/20 flex items-center justify-center cursor-pointer"
                >
                  <Minus className="w-2.5 h-2.5 text-black/75 opacity-60 group-hover/lights:opacity-100 transition-opacity" strokeWidth={2.5} />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleMaximizeWindow(win.id);
                  }}
                  title={win.isMaximized ? 'Exit Fullscreen' : 'Fullscreen'}
                  aria-label={win.isMaximized ? `Restore ${win.title}` : `Fullscreen ${win.title}`}
                  className="w-3.5 h-3.5 rounded-full bg-[#28c840] hover:brightness-105 border border-black/20 flex items-center justify-center cursor-pointer"
                >
                  {win.isMaximized ? (
                    <Minimize2 className="w-2 h-2 text-black/75 opacity-60 group-hover/lights:opacity-100 transition-opacity" strokeWidth={2.5} />
                  ) : (
                    <Maximize2 className="w-2 h-2 text-black/75 opacity-60 group-hover/lights:opacity-100 transition-opacity" strokeWidth={2.5} />
                  )}
                </button>
              </div>

              <div className="flex items-center gap-2 min-w-0">
                <AppIcon appId={win.id} size="xs" variant="macos" />
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-100 truncate">
                  {win.title}
                </span>
              </div>

              <div
                data-window-controls
                onPointerDown={stopBtnDown}
                className="flex items-center gap-0.5 shrink-0"
              >
                <button
                  type="button"
                  onClick={() => handleSnapOption(win.snap === 'left' ? 'none' : 'left')}
                  title="Tile Left"
                  aria-label="Tile window left"
                  className="p-1.5 rounded hover:bg-black/5 dark:hover:bg-white/10 text-slate-500 dark:text-slate-300 cursor-pointer"
                >
                  <PanelLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleSnapOption(win.snap === 'right' ? 'none' : 'right')}
                  title="Tile Right"
                  aria-label="Tile window right"
                  className="p-1.5 rounded hover:bg-black/5 dark:hover:bg-white/10 text-slate-500 dark:text-slate-300 cursor-pointer"
                >
                  <PanelRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </>
          ) : (
            <>
              {/* Windows Title & Authentic Right-Side Window Controls */}
              <div className="flex items-center gap-2 min-w-0">
                <AppIcon appId={win.id} size="xs" variant="windows" />
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-100 truncate">
                  {win.title}
                </span>
              </div>

              <div
                data-window-controls
                onPointerDown={stopBtnDown}
                className="flex items-center h-full shrink-0 relative"
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    minimizeWindow(win.id);
                  }}
                  title="Minimize"
                  aria-label={`Minimize ${win.title}`}
                  className="w-11 h-full flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-black/8 dark:hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>

                <div
                  className="relative h-full"
                  onMouseEnter={() => setShowSnapMenu(true)}
                  onMouseLeave={() => setShowSnapMenu(false)}
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleMaximizeWindow(win.id);
                    }}
                    title={win.isMaximized ? 'Restore Down' : 'Maximize / Fullscreen'}
                    aria-label={win.isMaximized ? `Restore ${win.title}` : `Maximize ${win.title}`}
                    className="w-11 h-full flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-black/8 dark:hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    {win.isMaximized ? (
                      <Copy className="w-3 h-3" />
                    ) : (
                      <Square className="w-3 h-3" />
                    )}
                  </button>

                  {showSnapMenu && (
                    <div className="absolute right-0 top-10 z-50 p-1.5 rounded-lg bg-white dark:bg-[#141d19] border border-slate-200 dark:border-white/15 shadow-xl flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleSnapOption('left')}
                        title="Snap Left (Alt+Left)"
                        className="p-1.5 rounded hover:bg-black/10 dark:hover:bg-white/10 text-slate-700 dark:text-slate-100 cursor-pointer"
                      >
                        <PanelLeft className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSnapOption('right')}
                        title="Snap Right (Alt+Right)"
                        className="p-1.5 rounded hover:bg-black/10 dark:hover:bg-white/10 text-slate-700 dark:text-slate-100 cursor-pointer"
                      >
                        <PanelRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    closeWindow(win.id);
                  }}
                  title="Close"
                  aria-label={`Close ${win.title}`}
                  className="w-11 h-full flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-[#c42b1c] hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </>
          )}
        </header>

        {/* Window Content */}
        <div className="flex-1 min-h-0 overflow-y-auto os-scroll">
          <AppContentRenderer appId={win.id} />
        </div>

        {/* Bottom-right resize grip */}
        {!win.isMaximized && win.snap === 'none' && (
          <div
            onPointerDown={startResize}
            aria-hidden="true"
            className="absolute right-0 bottom-0 w-4 h-4 cursor-nwse-resize"
          />
        )}
      </motion.section>
    </>
  );
};
