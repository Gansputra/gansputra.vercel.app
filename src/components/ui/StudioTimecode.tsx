"use client";

import React, { useEffect, useRef, useState } from "react";
import { useSettings } from "@/context/SettingsContext";
import { cn } from "@/lib/utils";

/**
 * Lightweight After Effects-inspired REC & running timecode indicator (24fps).
 * Easter Egg: Triple-click REC (or press Shift+B) to toggle Blueprint / Layer Outline Mode.
 */
export const StudioTimecode = () => {
  const { reducedMotion } = useSettings();
  const [frames, setFrames] = useState(0);
  const [blueprint, setBlueprint] = useState(false);
  const clickTimesRef = useRef<number[]>([]);

  useEffect(() => {
    if (reducedMotion) return;
    const interval = setInterval(() => {
      setFrames((prev) => (prev + 2) % (24 * 3600));
    }, 83);
    return () => clearInterval(interval);
  }, [reducedMotion]);

  useEffect(() => {
    if (blueprint) {
      document.documentElement.dataset.blueprint = "true";
    } else {
      delete document.documentElement.dataset.blueprint;
    }
    return () => {
      delete document.documentElement.dataset.blueprint;
    };
  }, [blueprint]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || target?.isContentEditable) return;
      if (e.shiftKey && e.key.toLowerCase() === "b") {
        setBlueprint((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const handleRecClick = () => {
    if (blueprint) {
      setBlueprint(false);
      clickTimesRef.current = [];
      return;
    }

    const now = Date.now();
    const recent = clickTimesRef.current.filter((t) => now - t < 900);
    recent.push(now);
    clickTimesRef.current = recent;

    if (recent.length >= 3) {
      setBlueprint(true);
      clickTimesRef.current = [];
    }
  };

  const fps = 24;
  const f = frames % fps;
  const totalSeconds = Math.floor(frames / fps);
  const s = totalSeconds % 60;
  const m = Math.floor(totalSeconds / 60) % 60;
  const h = Math.floor(totalSeconds / 3600);

  const formatted = `${String(h).padStart(2, "0")}:${String(m).padStart(
    2,
    "0"
  )}:${String(s).padStart(2, "0")}:${String(f).padStart(2, "0")}`;

  return (
    <button
      type="button"
      onClick={handleRecClick}
      title={
        blueprint
          ? "Click to exit Blueprint Mode"
          : "Triple-click REC (or Shift+B) for Blueprint Mode"
      }
      className={cn(
        "inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.14em] tabular-nums cursor-pointer transition-colors",
        blueprint ? "text-primary" : ""
      )}
    >
      <span className="inline-flex items-center gap-1 text-[#D92D3A] font-bold">
        <span
          className="w-1.5 h-1.5 rounded-full bg-[#D92D3A] animate-pulse"
          aria-hidden="true"
        />
        <span>{blueprint ? "WIRE" : "REC"}</span>
      </span>
      <span className="text-muted-foreground hidden sm:inline">
        {blueprint ? "BLUEPRINT ON" : formatted}
      </span>
    </button>
  );
};
