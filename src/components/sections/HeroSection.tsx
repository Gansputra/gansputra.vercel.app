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
    countLabel: "3 AMVs • @gexvexedit",
  },
];

export const HeroSection = () => {
  const { goToWorksWithFilter } = useActiveSection();
  const { persona, setPersona } = usePersona();
  const [hoveredCol, setHoveredCol] = useState<HoveredCol>(null);
  const [mobileColId, setMobileColId] = useState<Exclude<PersonaMode, "unified">>("gansputra");

  const activeCol: HoveredCol =
    hoveredCol ?? (persona !== "unified" ? persona : null);

  const activeMobileId: Exclude<PersonaMode, "unified"> =
    persona !== "unified" ? persona : mobileColId;
  const activeMobileCol =
    PORTAL_COLUMNS.find((c) => c.id === activeMobileId) ?? PORTAL_COLUMNS[1];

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
      {/* ======================================================
          MOBILE & TABLET ONLY (< lg): FULL-BLEED CARD + QUICK TAB
         ====================================================== */}
      <div className="flex lg:hidden flex-1 min-h-0 flex-col w-full">
        {/* Quick Tab Switcher (01 / 02 / 03) */}
        <div
          role="tablist"
          aria-label="Select identity"
          className="grid grid-cols-3 border-b border-border bg-background/80"
        >
          {PORTAL_COLUMNS.map((col) => {
            const isSelected = activeMobileCol.id === col.id;
            return (
              <button
                key={col.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setMobileColId(col.id);
                  setPersona(col.id);
                }}
                className={cn(
                  "relative py-3 px-2 text-center font-mono uppercase transition-colors cursor-pointer border-r border-border last:border-r-0",
                  isSelected
                    ? "bg-card/70 text-foreground font-bold"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <span
                  className="block text-[9px] tracking-[0.2em]"
                  style={{ color: isSelected ? col.accentColor : undefined }}
                >
                  {col.index}
                </span>
                <span className="block text-[11px] tracking-[0.12em] mt-0.5 truncate">
                  {col.handle}
                </span>
                {isSelected && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 inset-x-0 h-[2px]"
                    style={{ backgroundColor: col.accentColor }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Full-Bleed Spotlight Card */}
        <div className="relative flex-1 min-h-0 flex flex-col justify-between p-6 sm:p-10 overflow-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <Image
              key={activeMobileCol.image}
              src={activeMobileCol.image}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-center opacity-35 transition-opacity duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/75 to-background/35" />
          </div>

          <div className="relative z-10 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em]">
            <span className="font-semibold" style={{ color: activeMobileCol.accentColor }}>
              {activeMobileCol.index} / Identity
            </span>
            <span className="text-muted-foreground">{activeMobileCol.disciplineTag}</span>
          </div>

          <div className="relative z-10 mt-auto space-y-3 max-w-md">
            <div>
              <h1 className="font-display font-bold uppercase text-4xl sm:text-5xl leading-[0.92] tracking-[-0.04em] text-foreground">
                {activeMobileCol.handle}
              </h1>
              <p
                className="text-xs font-mono uppercase tracking-[0.18em] mt-2"
                style={{ color: activeMobileCol.accentColor }}
              >
                {activeMobileCol.role}
              </p>
            </div>

            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {activeMobileCol.description}
            </p>

            <div className="flex items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => handleEnterPortal(activeMobileCol)}
                className="flex-1 py-3 px-4 bg-foreground text-background hover:bg-primary hover:text-primary-foreground text-[11px] font-mono font-semibold uppercase tracking-[0.16em] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Enter {activeMobileCol.handle}</span>
                <ArrowRight size={14} />
              </button>

              <button
                type="button"
                onClick={handleEnterUnified}
                className="py-3 px-4 border border-border bg-background/80 text-[11px] font-mono uppercase tracking-[0.14em] text-foreground hover:border-primary transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Layers size={13} className="text-primary" />
                <span>All ({selectedWorks.length})</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ======================================================
          DESKTOP (>= lg): 3-COLUMN INTERACTIVE PORTAL
         ====================================================== */}
      <div className="hidden lg:flex flex-1 min-h-0 flex-row w-full">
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
