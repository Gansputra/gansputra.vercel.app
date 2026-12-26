"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  Play,
  Maximize2,
  Github,
  ArrowUpRight,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { selectedWorks } from "@/data/selectedWorks";
import { UnifiedWork, WorkDiscipline } from "@/types/work";
import { WorkDetailModal } from "@/components/works/WorkDetailModal";
import { useActiveSection, WorksFilter } from "@/context/ActiveSectionContext";
import { usePersona } from "@/context/PersonaContext";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

const DISCIPLINE_LINKS: Record<
  WorkDiscipline,
  { label: string; href: string }
> = {
  amv: {
    label: "YouTube (@gexvexedit)",
    href: "https://youtube.com/@gexvexedit",
  },
  gfx: {
    label: "Pinterest Gallery",
    href: "https://pin.it/o8f9moE93",
  },
  dev: {
    label: "GitHub (@gansputra)",
    href: "https://github.com/gansputra",
  },
};

export const SelectedWorksSection = () => {
  const { activeIndex, worksFilter: filter, setWorksFilter: setFilter } = useActiveSection();
  const { persona } = usePersona();
  const { lang } = useLanguage();
  const [selectedWorkId, setSelectedWorkId] = useState<string>(selectedWorks[0].id);
  const [modalWork, setModalWork] = useState<UnifiedWork | null>(null);
  const [isExiting, setIsExiting] = useState(false);
  const [shutterKey, setShutterKey] = useState(0);
  const exitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
    };
  }, []);

  const transitionToWork = useCallback(
    (nextId: string) => {
      if (nextId === selectedWorkId && !isExiting) return;
      if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
      setIsExiting(true);
      exitTimerRef.current = setTimeout(() => {
        setSelectedWorkId(nextId);
        setIsExiting(false);
        setShutterKey((prev) => prev + 1);
      }, 190);
    },
    [selectedWorkId, isExiting]
  );

  const filteredWorks = useMemo(() => {
    if (filter === "all") return selectedWorks;
    return selectedWorks.filter((w) => w.discipline === filter);
  }, [filter]);

  const activeWork = useMemo(() => {
    return (
      filteredWorks.find((w) => w.id === selectedWorkId) ??
      filteredWorks[0] ??
      selectedWorks[0]
    );
  }, [filteredWorks, selectedWorkId]);

  const activeFilteredPos = filteredWorks.findIndex((w) => w.id === activeWork.id);
  const prevWork =
    filteredWorks.length > 1
      ? filteredWorks[
          (activeFilteredPos - 1 + filteredWorks.length) % filteredWorks.length
        ]
      : null;
  const nextWork =
    filteredWorks.length > 1
      ? filteredWorks[(activeFilteredPos + 1) % filteredWorks.length]
      : null;

  const stepWork = useCallback(
    (delta: number) => {
      if (filteredWorks.length === 0) return;
      const nextPos =
        (activeFilteredPos + delta + filteredWorks.length) % filteredWorks.length;
      const nextWork = filteredWorks[nextPos];
      if (nextWork) {
        transitionToWork(nextWork.id);
      }
    },
    [activeFilteredPos, filteredWorks, transitionToWork]
  );

  // Keyboard ↑ / ↓ stepping through cinema scenes while viewing Selected Works
  useEffect(() => {
    if (activeIndex !== 1) return;
    const handleKey = (e: KeyboardEvent) => {
      if (document.body.dataset.modalOpen === "true") return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        stepWork(1);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        stepWork(-1);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeIndex, stepWork]);

  const filterTabs: { id: WorksFilter; label: string; count: number }[] = [
    { id: "all", label: lang === "id" ? "Semua" : "All", count: selectedWorks.length },
    {
      id: "amv",
      label: "AMV",
      count: selectedWorks.filter((w) => w.discipline === "amv").length,
    },
    {
      id: "gfx",
      label: "GFX",
      count: selectedWorks.filter((w) => w.discipline === "gfx").length,
    },
    {
      id: "dev",
      label: "Engineering",
      count: selectedWorks.filter((w) => w.discipline === "dev").length,
    },
  ];

  const disciplineArchiveLink = DISCIPLINE_LINKS[activeWork.discipline];
  const isGfx = activeWork.discipline === "gfx";
  const isAmv = activeWork.discipline === "amv";
  const isDev = activeWork.discipline === "dev";

  return (
    <section
      id="works"
      aria-label="Selected Works — IMAX Screening Room"
      className="relative w-screen h-full flex-shrink-0 pt-14 sm:pt-16 pb-[66px] sm:pb-[70px] flex flex-col justify-between overflow-hidden"
    >
      {/* ======================================================
          AMBIENT PROJECTOR BACKDROP (REFLECTS ACTIVE WORK)
         ====================================================== */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <Image
          key={`ambient-${activeWork.id}`}
          src={activeWork.image}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center blur-3xl scale-110 opacity-25 transition-opacity duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/70 to-background/95" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 65% at 50% 50%, transparent 25%, var(--background) 100%)",
          }}
        />
      </div>

      {/* ======================================================
          TOP HEADER + DISCIPLINE FILTER
         ====================================================== */}
      <div className="relative z-10 max-w-[1440px] mx-auto w-full px-5 sm:px-8 lg:px-12 pt-3 sm:pt-4 pb-2.5 border-b border-border/80 flex flex-col md:flex-row md:items-end justify-between gap-2.5">
        <div className="flex items-baseline gap-4">
          <h2 className="font-display text-xl sm:text-3xl font-bold uppercase tracking-tight text-foreground leading-none">
            {persona === "gstrafx"
              ? "gstrafx — GFX"
              : persona === "gexvex"
              ? "GexVex — AMV"
              : persona === "gansputra"
              ? "Gansputra — Engineering"
              : lang === "id"
              ? "Karya Pilihan"
              : "Selected Works"}
          </h2>
          <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
            SCENE {String(activeFilteredPos + 1).padStart(2, "0")} /{" "}
            {String(filteredWorks.length).padStart(2, "0")}
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Filter works by discipline"
          className="flex items-center gap-1 overflow-x-auto no-scrollbar"
        >
          {filterTabs.map((tab) => {
            const isSelected = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setFilter(tab.id);
                  const nextList =
                    tab.id === "all"
                      ? selectedWorks
                      : selectedWorks.filter((w) => w.discipline === tab.id);
                  if (nextList[0]) {
                    transitionToWork(nextList[0].id);
                  }
                }}
                className={cn(
                  "px-2.5 sm:px-3 py-1.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.14em] border transition-colors whitespace-nowrap cursor-pointer",
                  isSelected
                    ? "border-primary bg-primary text-primary-foreground font-semibold"
                    : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/40"
                )}
              >
                {tab.label} ({tab.count})
              </button>
            );
          })}
        </div>
      </div>

      {/* ======================================================
          CENTER: IMAX CINEMA SCREENING STAGE + WING SILHOUETTES
         ====================================================== */}
      <div className="relative z-10 flex-1 min-h-0 w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-10 py-3 sm:py-5 flex items-center justify-center gap-4 xl:gap-6 overflow-hidden">
        {/* LEFT WING SILHOUETTE (PREVIOUS WORK) */}
        {prevWork && (
          <button
            type="button"
            onClick={() => stepWork(-1)}
            aria-label={`Previous work: ${prevWork.title}`}
            className="hidden lg:flex relative flex-col justify-between w-[13%] xl:w-[16%] h-[70%] max-h-[44dvh] flex-shrink-0 bg-black/80 border border-white/10 overflow-hidden cursor-pointer group/wing transition-all duration-500 opacity-30 hover:opacity-80 scale-[0.94] hover:scale-100 text-left"
          >
            <Image
              src={prevWork.image}
              alt=""
              fill
              sizes="240px"
              className="object-cover grayscale blur-[3px] group-hover/wing:grayscale-0 group-hover/wing:blur-[1px] transition-all duration-500 opacity-75"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background via-black/50 to-black/25"
            />
            <div className="relative z-10 p-2.5 flex items-center justify-between text-[9px] font-mono uppercase tracking-[0.2em] text-zinc-400 group-hover/wing:text-primary transition-colors">
              <span>PREV // {prevWork.index}</span>
              <ChevronLeft size={13} />
            </div>
            <div className="relative z-10 p-2.5 bg-gradient-to-t from-black/90 to-transparent">
              <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-zinc-400 truncate">
                {prevWork.disciplineLabel}
              </p>
              <p className="text-xs font-display font-bold uppercase text-white/80 group-hover/wing:text-white truncate">
                {prevWork.title}
              </p>
            </div>
          </button>
        )}

        <div
          className="group relative w-full lg:flex-1 max-w-5xl h-full max-h-[58dvh] sm:max-h-[62dvh] bg-black border border-white/15 shadow-[0_30px_90px_-15px_rgba(0,0,0,0.95)] overflow-hidden flex flex-col justify-between"
        >
          {/* Top Cinema Letterbox Bar */}
          <div className="relative z-20 h-4 sm:h-6 bg-black border-b border-white/10 px-4 flex items-center justify-between text-[9px] font-mono uppercase tracking-[0.22em] text-zinc-400">
            <span className="text-primary font-bold">
              {activeWork.index} — {activeWork.disciplineLabel}
            </span>
            <span className="hidden sm:inline">
              {isDev
                ? `github.com/Gansputra/${activeWork.title.toLowerCase().replace(/\s+/g, "")}`
                : `${activeWork.subtitle} • ${activeWork.year}`}
            </span>
          </div>

          {/* Main Projected Visual */}
          <div
            onClick={() => setModalWork(activeWork)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setModalWork(activeWork);
              }
            }}
            aria-label={`Open ${activeWork.title} preview`}
            className="relative flex-1 min-h-0 w-full overflow-hidden cursor-pointer bg-[#050506]"
          >
            <div
              key={activeWork.id}
              className={cn(
                "absolute inset-0",
                isExiting ? "animate-cinema-exit" : "animate-cinema-dissolve"
              )}
            >
              {/* Soft inner projector glow behind portrait GFX */}
              {isGfx && (
                <Image
                  src={activeWork.image}
                  alt=""
                  fill
                  sizes="100vw"
                  className="object-cover blur-2xl opacity-30 scale-110 pointer-events-none"
                />
              )}

              <Image
                src={activeWork.image}
                alt={activeWork.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 1024px"
                className={cn(
                  "cinema-ken-burns",
                  isGfx
                    ? "object-contain p-2 sm:p-4"
                    : isDev
                    ? "object-cover object-top"
                    : "object-cover object-center"
                )}
              />
            </div>

            {/* Projector Shutter Flash on Scene Switch */}
            {shutterKey > 0 && (
              <div
                key={`shutter-${shutterKey}`}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 bg-white animate-shutter-flash"
              />
            )}

            {/* Cinema Vignette & Title Scrim */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/30"
            />

            {/* Subtle Top Shimmer Sweep */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 inset-x-0 h-[1px] overflow-hidden z-20"
            >
              <div
                className="border-sweep-bar h-full w-1/3"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, var(--primary), transparent)",
                }}
              />
            </div>

            {/* Screen Edge Controls (< / >) */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                stepWork(-1);
              }}
              aria-label="Previous scene"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 h-9 w-9 sm:h-10 sm:w-10 flex items-center justify-center bg-black/65 hover:bg-primary text-white hover:text-primary-foreground border border-white/15 transition-colors cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                stepWork(1);
              }}
              aria-label="Next scene"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 h-9 w-9 sm:h-10 sm:w-10 flex items-center justify-center bg-black/65 hover:bg-primary text-white hover:text-primary-foreground border border-white/15 transition-colors cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>

            {/* Movie Title Card Overlay (Bottom Left) */}
            <div
              key={`title-${activeWork.id}`}
              className={cn(
                "absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-7 sm:right-7 z-20 flex flex-col sm:flex-row sm:items-end justify-between gap-3",
                isExiting
                  ? "opacity-0 translate-y-2 transition-all duration-200"
                  : "animate-cinema-text"
              )}
            >
              <div className="space-y-1 max-w-xl">
                <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-primary font-semibold">
                  {activeWork.subtitle} • {activeWork.tags.slice(0, 3).join(" / ")}
                </p>
                <h3
                  data-text={activeWork.title}
                  className="glitch-title font-display text-xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-tight text-white leading-none"
                >
                  {activeWork.title}
                </h3>
                <p className="hidden sm:block text-xs sm:text-sm text-zinc-300 line-clamp-1">
                  {activeWork.description}
                </p>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setModalWork(activeWork);
                }}
                className="self-start sm:self-end inline-flex items-center gap-2 px-4 py-2 bg-white text-zinc-950 hover:bg-primary hover:text-primary-foreground text-[11px] font-mono font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer flex-shrink-0"
              >
                {isAmv ? (
                  <>
                    <Play size={12} fill="currentColor" />
                    <span>{lang === "id" ? "Putar AMV" : "Play AMV"}</span>
                  </>
                ) : isGfx ? (
                  <>
                    <Maximize2 size={12} />
                    <span>{lang === "id" ? "Lihat Penuh" : "Inspect Plate"}</span>
                  </>
                ) : (
                  <>
                    <ArrowUpRight size={13} />
                    <span>{lang === "id" ? "Buka Detail" : "Open Dossier"}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Bottom Cinema Letterbox Bar */}
          <div className="relative z-20 h-4 sm:h-6 bg-black border-t border-white/10 px-4 flex items-center justify-between text-[9px] font-mono uppercase tracking-[0.2em] text-zinc-500">
            <span>IMAX ASPECT // SCREENING</span>
            <span className="hidden sm:inline">CLICK SCREEN TO EXPAND</span>
          </div>
        </div>

        {/* RIGHT WING SILHOUETTE (NEXT WORK) */}
        {nextWork && (
          <button
            type="button"
            onClick={() => stepWork(1)}
            aria-label={`Next work: ${nextWork.title}`}
            className="hidden lg:flex relative flex-col justify-between w-[13%] xl:w-[16%] h-[70%] max-h-[44dvh] flex-shrink-0 bg-black/80 border border-white/10 overflow-hidden cursor-pointer group/wing transition-all duration-500 opacity-30 hover:opacity-80 scale-[0.94] hover:scale-100 text-right"
          >
            <Image
              src={nextWork.image}
              alt=""
              fill
              sizes="240px"
              className="object-cover grayscale blur-[3px] group-hover/wing:grayscale-0 group-hover/wing:blur-[1px] transition-all duration-500 opacity-75"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-l from-background via-black/50 to-black/25"
            />
            <div className="relative z-10 p-2.5 flex items-center justify-between text-[9px] font-mono uppercase tracking-[0.2em] text-zinc-400 group-hover/wing:text-primary transition-colors">
              <ChevronRight size={13} />
              <span>NEXT // {nextWork.index}</span>
            </div>
            <div className="relative z-10 p-2.5 bg-gradient-to-t from-black/90 to-transparent">
              <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-zinc-400 truncate">
                {nextWork.disciplineLabel}
              </p>
              <p className="text-xs font-display font-bold uppercase text-white/80 group-hover/wing:text-white truncate">
                {nextWork.title}
              </p>
            </div>
          </button>
        )}
      </div>

      {/* ======================================================
          BOTTOM SCENE REEL SELECTOR + EXTERNAL ARCHIVE LINK
         ====================================================== */}
      <div className="relative z-10 max-w-[1440px] mx-auto w-full px-5 sm:px-8 lg:px-12 py-2 sm:py-2.5 border-t border-border/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        {/* Scene Number Reel (No Horizontal Drag Needed) */}
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar" role="tablist" aria-label="Select scene">
          {filteredWorks.map((work, idx) => {
            const isSelected = work.id === activeWork.id;
            return (
              <button
                key={work.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => transitionToWork(work.id)}
                title={work.title}
                className={cn(
                  "px-2.5 py-1 border text-[10px] font-mono uppercase tracking-wider transition-colors cursor-pointer flex-shrink-0",
                  isSelected
                    ? "border-primary bg-primary text-primary-foreground font-bold"
                    : "border-border text-muted-foreground hover:border-foreground/50 hover:text-foreground"
                )}
              >
                {String(idx + 1).padStart(2, "0")}
              </button>
            );
          })}
        </div>

        {/* Contextual Links */}
        <div className="flex items-center justify-between sm:justify-end gap-2 flex-shrink-0">
          {activeWork.repoLink && (
            <a
              href={activeWork.repoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-border hover:border-primary text-[10px] font-mono uppercase tracking-wider text-foreground transition-colors"
            >
              <Github size={12} />
              <span>Repo</span>
            </a>
          )}

          <a
            href={disciplineArchiveLink.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-border hover:border-primary text-[10px] font-mono uppercase tracking-wider text-foreground hover:text-primary transition-colors"
          >
            <span>{disciplineArchiveLink.label}</span>
            <ExternalLink size={11} />
          </a>
        </div>
      </div>

      <WorkDetailModal work={modalWork} onClose={() => setModalWork(null)} />
    </section>
  );
};
