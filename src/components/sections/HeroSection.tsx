"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight, Layers } from "lucide-react";
import { useActiveSection } from "@/context/ActiveSectionContext";
import { usePersona, PersonaMode } from "@/context/PersonaContext";
import { selectedWorks } from "@/data/selectedWorks";
import { cn } from "@/lib/utils";

type HoveredCol = "gstrafx" | "gexvex" | "gansputra" | null;

interface PortalColumn {
  id: Exclude<PersonaMode, "unified">;
  index: string;
  handle: string;
  disciplineTag: string;
  role: string;
  description: string;
  image: string;
  accentColor: string;
  workFilter: "gfx" | "amv" | "dev";
  countLabel: string;
}

const PORTAL_COLUMNS: PortalColumn[] = [
  {
    id: "gstrafx",
    index: "01",
    handle: "GSTRAFX",
    disciplineTag: "GFX • Posters",
    role: "Visual Artist",
    description:
      "High-contrast anime & automotive posters, editorial typography, and graphic identity.",
    image: "/images/gfx/gojogfx.png",
    accentColor: "#E85D2A",
    workFilter: "gfx",
    countLabel: "6 Works",
  },
  {
    id: "gansputra",
    index: "02",
    handle: "GANSPUTRA",
    disciplineTag: "Web • Fullstack",
    role: "Developer",
    description:
      "Functional web tools and interfaces engineered with Next.js, TypeScript, and Python/Flask.",
    image: "/profile.png",
    accentColor: "#F28C28",
    workFilter: "dev",
    countLabel: "3 Projects",
  },
  {
    id: "gexvex",
    index: "03",
    handle: "GEXVEX",
    disciplineTag: "AMV • After Effects",
    role: "Video Editor",
    description:
      "Cinematic Anime Music Videos, velocity flow synchronization, and VFX compositing.",
    image: "/images/gfx/sukunagfx.png",
    accentColor: "#D92D3A",
    workFilter: "amv",
    countLabel: "3 Films • @gexvexedit",
  },
];

export const HeroSection = () => {
  const { goToWorksWithFilter } = useActiveSection();
  const { persona, setPersona } = usePersona();
  const [hoveredCol, setHoveredCol] = useState<HoveredCol>(null);

  const activeCol: HoveredCol =
    hoveredCol ?? (persona !== "unified" ? persona : null);

  const handleEnterPortal = (col: PortalColumn) => {
    setPersona(col.id);
    goToWorksWithFilter(col.workFilter);
  };

  const handleEnterUnified = () => {
    setPersona("unified");
    goToWorksWithFilter("all");
  };

  return (
    <section
      id="hero"
      aria-label="Choose Identity Portal"
      className="w-screen h-full flex-shrink-0 pt-14 sm:pt-16 pb-11 sm:pb-12 flex flex-col relative overflow-hidden"
    >
      {/* 3-Column Interactive Portal (1/3 • 1/3 • 1/3 — Hover to Expand) */}
      <div className="flex-1 min-h-0 flex flex-col lg:flex-row w-full">
        {PORTAL_COLUMNS.map((col, idx) => {
          const isFocused = activeCol === col.id;
          const isOtherFocused = activeCol !== null && activeCol !== col.id;

          return (
            <div
              key={col.id}
              onMouseEnter={() => setHoveredCol(col.id)}
              onMouseLeave={() => setHoveredCol(null)}
              onClick={() => handleEnterPortal(col)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleEnterPortal(col);
                }
              }}
              aria-label={`Enter ${col.handle} — ${col.role}`}
              className={cn(
                "group relative flex-1 min-h-0 flex flex-col justify-between p-5 sm:p-8 lg:p-10 cursor-pointer overflow-hidden transition-[flex-grow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                idx < PORTAL_COLUMNS.length - 1 &&
                  "border-b lg:border-b-0 lg:border-r border-border",
                isFocused && "lg:flex-[1.65]",
                isOtherFocused && "lg:flex-[0.75]"
              )}
            >
              {/* Subtle Artwork Backdrop */}
              <div
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute inset-0 transition-opacity duration-500",
                  isFocused ? "opacity-28" : "opacity-12"
                )}
              >
                <Image
                  src={col.image}
                  alt=""
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className={cn(
                    "object-cover object-center transition-transform duration-700 group-hover:scale-105",
                    isFocused && "scale-105"
                  )}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/85 to-background/55" />
              </div>

              {/* Top Micro-Label */}
              <div className="relative z-10 flex items-center justify-between text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.2em]">
                <span className="font-semibold" style={{ color: col.accentColor }}>
                  {col.index} / Identity
                </span>
                <span className="text-muted-foreground">{col.disciplineTag}</span>
              </div>

              {/* Lower-Mid Identity Block */}
              <div className="relative z-10 mt-auto mb-2 sm:mb-6 py-2 space-y-2 sm:space-y-3 max-w-md">
                <h1 className="font-display font-bold uppercase text-[clamp(1.75rem,3.6vw,3.6rem)] leading-[0.92] tracking-[-0.04em] text-foreground transition-transform duration-300 group-hover:translate-x-1">
                  {col.handle}
                </h1>
                <p
                  className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.18em]"
                  style={{ color: col.accentColor }}
                >
                  {col.role}
                </p>
                <p className="hidden sm:block text-xs lg:text-sm text-muted-foreground leading-relaxed">
                  {col.description}
                </p>
              </div>

              {/* Bottom Enter Action */}
              <div className="relative z-10 flex items-center justify-between pt-2.5 border-t border-border/70">
                <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.16em] text-foreground group-hover:text-primary transition-colors flex items-center gap-2 font-semibold">
                  <span>Enter {col.handle}</span>
                  <ArrowRight
                    size={13}
                    className="transition-transform duration-200 group-hover:translate-x-1.5"
                  />
                </span>
                <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">
                  {col.countLabel}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Floating Center Unified Archive Shortcut (Desktop) */}
      <button
        type="button"
        onClick={handleEnterUnified}
        className="hidden lg:inline-flex items-center gap-2 px-4 py-2 bg-background/95 border border-border hover:border-primary text-[10px] font-mono uppercase tracking-[0.18em] text-foreground hover:text-primary transition-colors absolute bottom-16 left-1/2 -translate-x-1/2 z-20 cursor-pointer shadow-lg"
      >
        <Layers size={12} className="text-primary" />
        <span>Explore All ({selectedWorks.length})</span>
      </button>
    </section>
  );
};
