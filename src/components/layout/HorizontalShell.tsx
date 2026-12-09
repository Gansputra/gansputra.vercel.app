"use client";

import React, { useEffect, useRef } from "react";
import { useActiveSection } from "@/context/ActiveSectionContext";
import { useSettings } from "@/context/SettingsContext";

interface HorizontalShellProps {
  children: React.ReactNode;
}

/**
 * Full-viewport horizontal navigation stage.
 * Supports wheel/trackpad gestures, keyboard arrows, touch swipes, and click navigation
 * while preventing accidental vertical page scrolling.
 */
export const HorizontalShell = ({ children }: HorizontalShellProps) => {
  const { activeIndex, nextSection, prevSection, goToIndex, sections } = useActiveSection();
  const { reducedMotion } = useSettings();

  const lastStepTimeRef = useRef<number>(0);
  const wheelAccumRef = useRef<number>(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  // Wheel / Trackpad handler
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      // Do not intercept if a modal is open
      if (document.body.dataset.modalOpen === "true") return;

      // Allow inner horizontal exhibition walls to glide smoothly before switching sections
      const target = e.target as HTMLElement | null;
      const horizontalScroll = target?.closest<HTMLElement>("[data-horizontal-scroll]");
      if (horizontalScroll) {
        const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
        const canScrollRight =
          delta > 0 &&
          horizontalScroll.scrollLeft + horizontalScroll.clientWidth <
            horizontalScroll.scrollWidth - 4;
        const canScrollLeft = delta < 0 && horizontalScroll.scrollLeft > 4;

        if (canScrollRight || canScrollLeft) {
          e.preventDefault();
          horizontalScroll.scrollLeft += delta;
          return;
        }
      }

      // Allow inner scrollable panels (like About/Contact on short mobile view)
      // to scroll vertically if they actually have overflow room in the scroll direction
      const innerScroll = target?.closest<HTMLElement>("[data-inner-scroll]");
      if (innerScroll && Math.abs(e.deltaY) >= Math.abs(e.deltaX)) {
        const canScrollDown =
          e.deltaY > 0 &&
          innerScroll.scrollTop + innerScroll.clientHeight < innerScroll.scrollHeight - 2;
        const canScrollUp = e.deltaY < 0 && innerScroll.scrollTop > 2;
        if (canScrollDown || canScrollUp) {
          return;
        }
      }

      e.preventDefault();

      const now = Date.now();
      if (now - lastStepTimeRef.current < 560) {
        wheelAccumRef.current = 0;
        return;
      }

      const dominantDelta =
        Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;

      wheelAccumRef.current += dominantDelta;

      if (Math.abs(wheelAccumRef.current) >= 38) {
        if (wheelAccumRef.current > 0) {
          nextSection();
        } else {
          prevSection();
        }
        wheelAccumRef.current = 0;
        lastStepTimeRef.current = now;
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [nextSection, prevSection]);

  // Keyboard navigation handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (document.body.dataset.modalOpen === "true") return;

      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || target?.isContentEditable) {
        return;
      }

      if (e.key === "ArrowRight" || e.key === "PageDown") {
        e.preventDefault();
        nextSection();
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        prevSection();
      } else if (e.key === "Home") {
        e.preventDefault();
        goToIndex(0);
      } else if (e.key === "End") {
        e.preventDefault();
        goToIndex(sections.length - 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSection, prevSection, goToIndex, sections.length]);

  // Touch swipe handler (Mobile / Tablet)
  const touchInsideHorizRef = useRef<boolean>(false);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (document.body.dataset.modalOpen === "true") return;
    if (e.touches.length !== 1) return;
    const target = e.target as HTMLElement | null;
    touchInsideHorizRef.current = !!target?.closest("[data-horizontal-scroll]");
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current) return;
    if (document.body.dataset.modalOpen === "true") return;
    if (touchInsideHorizRef.current) {
      touchStartRef.current = null;
      return;
    }

    const endX = e.changedTouches[0].clientX;
    const endY = e.changedTouches[0].clientY;
    const deltaX = touchStartRef.current.x - endX;
    const deltaY = touchStartRef.current.y - endY;
    touchStartRef.current = null;

    // Require intentional horizontal swipe
    if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY) * 1.25) {
      if (deltaX > 0) {
        nextSection();
      } else {
        prevSection();
      }
    }
  };

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-screen h-[100dvh] overflow-hidden bg-background text-foreground"
    >
      <div
        className="flex h-full will-change-transform"
        style={{
          width: `${sections.length * 100}vw`,
          transform: `translate3d(-${activeIndex * 100}vw, 0, 0)`,
          transition: reducedMotion
            ? "none"
            : "transform 680ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        {children}
      </div>
    </div>
  );
};

