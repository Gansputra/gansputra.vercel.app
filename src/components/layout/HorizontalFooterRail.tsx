"use client";

import React from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useActiveSection } from "@/context/ActiveSectionContext";
import { cn } from "@/lib/utils";

export const HorizontalFooterRail = () => {
  const { activeIndex, goToIndex, nextSection, prevSection, sections } = useActiveSection();

  const current = sections[activeIndex];
  const hasPrev = activeIndex > 0;
  const hasNext = activeIndex < sections.length - 1;

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-40 bg-background/90 backdrop-blur-md border-t border-border">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-11 sm:h-12 flex items-center justify-between gap-4 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.16em]">
        {/* Left: Current Chapter Indicator */}
        <div className="flex items-center gap-3 text-muted-foreground min-w-0">
          <span className="text-foreground font-semibold">
            {current?.index} / {String(sections.length).padStart(2, "0")}
          </span>
          <span className="hidden sm:inline text-border">—</span>
          <span className="hidden sm:inline truncate text-foreground/80">
            {current?.label}
          </span>
        </div>

        {/* Center: Step Dots */}
        <div className="hidden md:flex items-center gap-2" role="tablist" aria-label="Section indicators">
          {sections.map((section, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={section.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Go to ${section.label}`}
                onClick={() => goToIndex(idx)}
                className={cn(
                  "h-1.5 transition-all duration-300 cursor-pointer",
                  isActive ? "w-8 bg-primary" : "w-3 bg-border hover:bg-muted-foreground"
                )}
              />
            );
          })}
        </div>

        {/* Right: Prev / Next & Hint */}
        <div className="flex items-center gap-2">
          <span className="hidden lg:inline text-[10px] text-muted-foreground mr-2">
            Scroll or ← →
          </span>
          <button
            type="button"
            onClick={prevSection}
            disabled={!hasPrev}
            aria-label="Previous section"
            className="h-7 w-8 flex items-center justify-center border border-border text-foreground hover:border-primary hover:text-primary disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
          >
            <ArrowLeft size={13} />
          </button>
          <button
            type="button"
            onClick={nextSection}
            disabled={!hasNext}
            aria-label="Next section"
            className="h-7 w-8 flex items-center justify-center border border-border text-foreground hover:border-primary hover:text-primary disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
          >
            <ArrowRight size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
};

