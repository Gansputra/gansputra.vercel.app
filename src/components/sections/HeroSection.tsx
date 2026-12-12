"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Layers } from "lucide-react";
import { useActiveSection } from "@/context/ActiveSectionContext";
import { usePersona, PersonaMode } from "@/context/PersonaContext";
import { useSettings } from "@/context/SettingsContext";
import { useLanguage } from "@/context/LanguageContext";
import { selectedWorks } from "@/data/selectedWorks";
import { siteConfig } from "@/config/siteConfig";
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
  socialLabel: string;
  socialUrl: string;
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
    socialLabel: "TikTok • @gstra.fx",
    socialUrl: siteConfig.links.tiktok,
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
    socialLabel: "GitHub • @gansputra",
    socialUrl: siteConfig.links.github,
  },
  {
    id: "gexvex",
    index: "03",
    handle: "GEXVEX",
    disciplineTag: "AMV • After Effects",
    role: "AMV Editor",
    description:
      "Cinematic Anime Music Videos, velocity flow synchronization, and VFX compositing.",
    image: "/images/gfx/sukunagfx.png",
    accentColor: "#D92D3A",
    workFilter: "amv",
    countLabel: "3 AMVs",
    socialLabel: "YouTube • @gexvexedit",
    socialUrl: siteConfig.links.youtube,
  },
];

const CornerMarks = ({
  color,
  active,
}: {
  color: string;
  active: boolean;
}) => (
  <div
    aria-hidden="true"
    className={cn(
      "pointer-events-none absolute inset-3 sm:inset-4 z-10 transition-opacity duration-300",
      active ? "opacity-90" : "opacity-35 group-hover:opacity-75"
    )}
  >
    <span
      className="absolute top-0 left-0 w-2 h-2 border-t border-l"
      style={{ borderColor: color }}
    />
    <span
      className="absolute top-0 right-0 w-2 h-2 border-t border-r"
      style={{ borderColor: color }}
    />
    <span
      className="absolute bottom-0 left-0 w-2 h-2 border-b border-l"
      style={{ borderColor: color }}
    />
    <span
      className="absolute bottom-0 right-0 w-2 h-2 border-b border-r"
      style={{ borderColor: color }}
    />
  </div>
);

export const HeroSection = () => {
  const { goToWorksWithFilter } = useActiveSection();
  const { persona, setPersona } = usePersona();
  const { reducedMotion } = useSettings();
  const { lang } = useLanguage();
  const [hoveredCol, setHoveredCol] = useState<HoveredCol>(null);
  const [mobileColId, setMobileColId] = useState<Exclude<PersonaMode, "unified">>("gansputra");

  const getColDesc = (col: PortalColumn) => {
    if (lang === "en") return col.description;
    if (col.id === "gstrafx")
      return "Poster anime & otomotif kontras tinggi, tipografi editorial, dan identitas visual.";
    if (col.id === "gansputra")
      return "Aplikasi web dan antarmuka fungsional yang dibangun dengan Next.js, TypeScript, dan Python/Flask.";
    return "Anime Music Video sinematik, sinkronisasi velocity flow, dan kompositing VFX After Effects.";
  };

  const activeCol: HoveredCol =
    hoveredCol ?? (persona !== "unified" ? persona : null);

  const activeMobileId: Exclude<PersonaMode, "unified"> =
    persona !== "unified" ? persona : mobileColId;
  const activeMobileIndex = Math.max(
    0,
    PORTAL_COLUMNS.findIndex((c) => c.id === activeMobileId)
  );
  const activeMobileCol = PORTAL_COLUMNS[activeMobileIndex] ?? PORTAL_COLUMNS[1];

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
      className="w-screen h-full flex-shrink-0 pt-14 sm:pt-16 pb-[66px] sm:pb-[70px] flex flex-col relative overflow-hidden"
    >
      {/* ======================================================
          MOBILE & TABLET ONLY (< lg): SLIDING 3-CARD TRACK + SLIDING TAB
         ====================================================== */}
      <div className="flex lg:hidden flex-1 min-h-0 flex-col w-full">
        {/* Quick Tab Switcher (01 / 02 / 03) with Sliding Indicator */}
        <div
          role="tablist"
          aria-label="Select identity"
          className="relative grid grid-cols-3 border-b border-border bg-background/80"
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
                  className="block text-[9px] tracking-[0.2em] transition-colors duration-300"
                  style={{ color: isSelected ? col.accentColor : undefined }}
                >
                  {col.index}
                </span>
                <span className="block text-[11px] tracking-[0.12em] mt-0.5 truncate">
                  {col.handle}
                </span>
              </button>
            );
          })}

          {/* Smooth Sliding Underline Indicator */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-1/3 will-change-transform"
            style={{
              backgroundColor: activeMobileCol.accentColor,
              transform: `translate3d(${activeMobileIndex * 100}%, 0, 0)`,
              transition: reducedMotion
                ? "none"
                : "transform 380ms cubic-bezier(0.22, 1, 0.36, 1), background-color 300ms ease",
            }}
          />
        </div>

        {/* Sliding 3-Card Horizontal Track */}
        <div className="relative flex-1 min-h-0 w-full overflow-hidden">
          <div
            className="flex h-full will-change-transform"
            style={{
              width: "300%",
              transform: `translate3d(-${(activeMobileIndex * 100) / 3}%, 0, 0)`,
              transition: reducedMotion
                ? "none"
                : "transform 480ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            {PORTAL_COLUMNS.map((col) => (
              <div
                key={col.id}
                className="relative w-1/3 h-full flex-shrink-0 flex flex-col justify-between p-6 sm:p-10 overflow-hidden"
              >
                <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                  <Image
                    src={col.image}
                    alt=""
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover object-center opacity-35"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/75 to-background/35" />
                </div>

                <div className="relative z-10 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em]">
                  <span className="font-semibold" style={{ color: col.accentColor }}>
                    {col.index} / Identity
                  </span>
                  <span className="text-muted-foreground">{col.disciplineTag}</span>
                </div>

                <div className="relative z-10 mt-auto space-y-3 max-w-md">
                  <a
                    href={col.socialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-border bg-background/80 hover:border-primary text-[10px] font-mono uppercase tracking-[0.14em] text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <span>{col.socialLabel}</span>
                    <ArrowUpRight size={11} style={{ color: col.accentColor }} />
                  </a>

                  <div>
                    <h1
                      data-text={col.handle}
                      className="glitch-title font-display font-bold uppercase text-4xl sm:text-5xl leading-[0.92] tracking-[-0.04em] text-foreground"
                    >
                      {col.handle}
                    </h1>
                    <p
                      className="text-xs font-mono uppercase tracking-[0.18em] mt-2"
                      style={{ color: col.accentColor }}
                    >
                      {col.role}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {getColDesc(col)}
                  </p>

                  <div className="flex items-center gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => handleEnterPortal(col)}
                      className="flex-1 py-3 px-4 bg-foreground text-background hover:bg-primary hover:text-primary-foreground text-[11px] font-mono font-semibold uppercase tracking-[0.16em] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>{lang === "id" ? `Masuk ${col.handle}` : `Enter ${col.handle}`}</span>
                      <ArrowRight size={14} />
                    </button>

                    <button
                      type="button"
                      onClick={handleEnterUnified}
                      className="py-3 px-4 border border-border bg-background/80 text-[11px] font-mono uppercase tracking-[0.14em] text-foreground hover:border-primary transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <Layers size={13} className="text-primary" />
                      <span>{lang === "id" ? `Semua (${selectedWorks.length})` : `All (${selectedWorks.length})`}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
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
                    "chromatic-hover object-cover object-center transition-transform duration-700 group-hover:scale-105",
                    isFocused && "scale-105"
                  )}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/85 to-background/55" />
              </div>

              {/* Subtle Top Light Sweep on Focused Portal */}
              {isFocused && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 inset-x-0 h-[1px] overflow-hidden z-20"
                >
                  <div
                    className="border-sweep-bar h-full w-1/3"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${col.accentColor}, transparent)`,
                    }}
                  />
                </div>
              )}

              {/* Architectural Corner Registration Marks */}
              <CornerMarks color={col.accentColor} active={isFocused} />

              {/* Divider Vertical Coordinate Tick */}
              {idx < PORTAL_COLUMNS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none hidden lg:flex items-center justify-center absolute top-1/2 -right-3 -translate-y-1/2 z-20 px-1 py-2 bg-background text-[9px] font-mono tracking-[0.22em] text-muted-foreground/70 [writing-mode:vertical-rl]"
                >
                  {col.index} {"//"} {idx === 0 ? "02" : "03"}
                </span>
              )}

              {/* Top Micro-Label + Coordinate Readout */}
              <div className="relative z-10 space-y-1.5">
                <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.2em]">
                  <span className="font-semibold" style={{ color: col.accentColor }}>
                    {col.index} / Identity
                  </span>
                  <span className="text-muted-foreground">{col.disciplineTag}</span>
                </div>
                <div className="flex items-center justify-between text-[9px] font-mono uppercase tracking-[0.18em] text-muted-foreground/55">
                  <span>6.2088° S • 106.8456° E</span>
                  <span>FRAME {col.index}</span>
                </div>
              </div>

              {/* Lower-Mid Identity Block */}
              <div className="relative z-10 mt-auto mb-2 sm:mb-6 py-2 space-y-2 sm:space-y-3 max-w-md">
                <a
                  href={col.socialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-border bg-background/80 hover:border-primary text-[10px] font-mono uppercase tracking-[0.14em] text-muted-foreground hover:text-foreground transition-colors"
                >
                  <span>{col.socialLabel}</span>
                  <ArrowUpRight size={11} style={{ color: col.accentColor }} />
                </a>

                <h1
                  data-text={col.handle}
                  className="glitch-title font-display font-bold uppercase text-[clamp(1.75rem,3.6vw,3.6rem)] leading-[0.92] tracking-[-0.04em] text-foreground transition-transform duration-300 group-hover:translate-x-1"
                >
                  {col.handle}
                </h1>
                <p
                  className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.18em]"
                  style={{ color: col.accentColor }}
                >
                  {col.role}
                </p>
                <p className="hidden sm:block text-xs lg:text-sm text-muted-foreground leading-relaxed">
                  {getColDesc(col)}
                </p>
              </div>

              {/* Bottom Enter Action */}
              <div className="relative z-10 flex items-center justify-between pt-2.5 border-t border-border/70">
                <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.16em] text-foreground group-hover:text-primary transition-colors flex items-center gap-2 font-semibold">
                  <span>{lang === "id" ? `Masuk ${col.handle}` : `Enter ${col.handle}`}</span>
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
        className="hidden lg:inline-flex items-center gap-2 px-4 py-2 bg-background/95 border border-border hover:border-primary text-[10px] font-mono uppercase tracking-[0.18em] text-foreground hover:text-primary transition-colors absolute bottom-20 left-1/2 -translate-x-1/2 z-20 cursor-pointer shadow-lg"
      >
        <Layers size={12} className="text-primary" />
        <span>
          {lang === "id"
            ? `Lihat Semua (${selectedWorks.length})`
            : `Explore All (${selectedWorks.length})`}
        </span>
      </button>
    </section>
  );
};
