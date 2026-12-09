"use client";

import React, { useEffect, useState } from "react";
import { useSettings } from "@/context/SettingsContext";
import { cn } from "@/lib/utils";

interface SplashScreenProps {
  onComplete: () => void;
}

/**
 * Lightweight 3-Column Editorial Shutter Splash Screen.
 * Introduces all 3 identities (gstrafx, GexVex, Gansputra) at 60 FPS using pure CSS transforms.
 */
export const SplashScreen = ({ onComplete }: SplashScreenProps) => {
  const { reducedMotion } = useSettings();
  const [progress, setProgress] = useState(0);
  const [isOpening, setIsOpening] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      onComplete();
      return;
    }

    const duration = 1250;
    const start = performance.now();
    let rafId = 0;
    let finishTimer: ReturnType<typeof setTimeout> | undefined;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        setIsOpening(true);
        finishTimer = setTimeout(onComplete, 560);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      if (finishTimer) clearTimeout(finishTimer);
    };
  }, [reducedMotion, onComplete]);

  const handleSkip = () => {
    setIsOpening(true);
    setTimeout(onComplete, 420);
  };

  return (
    <div
      role="status"
      aria-label="Loading portfolio"
      className={cn(
        "fixed inset-0 z-[9999] overflow-hidden select-none grid grid-cols-1 sm:grid-cols-3",
        isOpening && "pointer-events-none"
      )}
    >
      {/* Shutter 1: gstrafx (GFX) */}
      <div
        className={cn(
          "bg-[#0B0A0A] border-b sm:border-b-0 sm:border-r border-white/10 flex flex-col justify-between p-5 sm:p-8 transition-transform duration-500 ease-[cubic-bezier(0.77,0,0.175,1)] will-change-transform",
          isOpening
            ? "max-sm:-translate-x-full sm:-translate-y-full"
            : "translate-x-0 translate-y-0"
        )}
      >
        <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.22em] text-zinc-400">
          <span className="w-1.5 h-1.5 bg-[#E85D2A]" />
          <span>01 / GFX</span>
        </div>
        <div className="my-auto">
          <span className="block text-[10px] font-mono uppercase tracking-[0.24em] text-[#E85D2A] mb-1">
            Visual Artist
          </span>
          <h2 className="font-display font-bold uppercase text-2xl sm:text-4xl lg:text-5xl tracking-tighter text-[#F3EFEA]">
            GSTRAFX
          </h2>
        </div>
        <span className="hidden sm:block text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500">
          Posters &amp; Identity
        </span>
      </div>

      {/* Shutter 2: Gansputra (Engineering) */}
      <div
        className={cn(
          "bg-[#09080A] border-b sm:border-b-0 sm:border-r border-white/10 flex flex-col justify-between p-5 sm:p-8 transition-transform duration-500 delay-75 ease-[cubic-bezier(0.77,0,0.175,1)] will-change-transform",
          isOpening
            ? "max-sm:translate-x-full sm:translate-y-full"
            : "translate-x-0 translate-y-0"
        )}
      >
        <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.22em] text-zinc-400">
          <span>02 / Engineering</span>
        </div>
        <div className="my-auto">
          <span className="block text-[10px] font-mono uppercase tracking-[0.24em] text-[#F28C28] mb-1">
            Developer
          </span>
          <h2 className="font-display font-bold uppercase text-2xl sm:text-4xl lg:text-5xl tracking-tighter text-[#F3EFEA]">
            GANSPUTRA
          </h2>
        </div>
        <span className="hidden sm:block text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500">
          Fullstack Web
        </span>
      </div>

      {/* Shutter 3: GexVex (AMV) */}
      <div
        className={cn(
          "bg-[#0B0A0A] flex flex-col justify-between p-5 sm:p-8 transition-transform duration-500 delay-100 ease-[cubic-bezier(0.77,0,0.175,1)] will-change-transform",
          isOpening
            ? "max-sm:-translate-x-full sm:-translate-y-full"
            : "translate-x-0 translate-y-0"
        )}
      >
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-zinc-400">
            03 / AMV
          </span>
          <button
            type="button"
            onClick={handleSkip}
            className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-400 hover:text-white px-2.5 py-1 border border-white/15 hover:border-white/40 transition-colors cursor-pointer pointer-events-auto"
          >
            Skip →
          </button>
        </div>
        <div className="my-auto">
          <span className="block text-[10px] font-mono uppercase tracking-[0.24em] text-[#D92D3A] mb-1">
            AMV Editor
          </span>
          <h2 className="font-display font-bold uppercase text-2xl sm:text-4xl lg:text-5xl tracking-tighter text-[#F3EFEA]">
            GEXVEX
          </h2>
        </div>
        <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-400">
          <span className="hidden sm:inline text-zinc-500">After Effects AMV</span>
          <span className="text-[#F3EFEA] font-bold ml-auto">
            {String(progress).padStart(2, "0")}%
          </span>
        </div>
      </div>

      {/* Bottom Progress Hairline */}
      <div
        className={cn(
          "absolute bottom-0 left-0 right-0 h-[2px] bg-white/10 transition-opacity duration-200",
          isOpening ? "opacity-0" : "opacity-100"
        )}
      >
        <div
          className="h-full bg-[#E85D2A] transition-[width] duration-75 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};
