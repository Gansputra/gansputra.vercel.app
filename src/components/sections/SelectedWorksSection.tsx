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

  const wallRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Record<string, HTMLElement | null>>({});
  const dragStateRef = useRef<{
    isDown: boolean;
    startX: number;
    scrollLeft: number;
    moved: boolean;
  }>({ isDown: false, startX: 0, scrollLeft: 0, moved: false });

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

  const centerCard = useCallback((id: string) => {
    const el = cardRefs.current[id];
    const wall = wallRef.current;
    if (!el || !wall) return;

    const targetLeft =
      el.offsetLeft - wall.clientWidth / 2 + el.clientWidth / 2;
    wall.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: "smooth",
    });
  }, []);

  const selectAndCenter = useCallback(
    (work: UnifiedWork) => {
      setSelectedWorkId(work.id);
      centerCard(work.id);
    },
    [centerCard]
  );

  const stepWork = useCallback(
    (delta: number) => {
      if (filteredWorks.length === 0) return;
      const nextPos =
        (activeFilteredPos + delta + filteredWorks.length) % filteredWorks.length;
      const nextWork = filteredWorks[nextPos];
      if (nextWork) {
        selectAndCenter(nextWork);
      }
    },
    [activeFilteredPos, filteredWorks, selectAndCenter]
  );

  // Keyboard ↑ / ↓ stepping through works while viewing Selected Works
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

  // Drag-to-pan on desktop mouse
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const wall = wallRef.current;
    if (!wall) return;
    dragStateRef.current = {
      isDown: true,
      startX: e.pageX - wall.offsetLeft,
      scrollLeft: wall.scrollLeft,
      moved: false,
    };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const wall = wallRef.current;
    if (!wall || !dragStateRef.current.isDown) return;
    const x = e.pageX - wall.offsetLeft;
    const walk = (x - dragStateRef.current.startX) * 1.3;
    if (Math.abs(walk) > 6) {
      dragStateRef.current.moved = true;
    }
    wall.scrollLeft = dragStateRef.current.scrollLeft - walk;
  };

  const handleMouseUpOrLeave = () => {
    dragStateRef.current.isDown = false;
  };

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

  return (
    <section
      id="works"
      aria-label="Selected Works Exhibition Wall"
      className="w-screen h-full flex-shrink-0 pt-14 sm:pt-16 pb-[66px] sm:pb-[70px] flex flex-col justify-between overflow-hidden"
    >
      {/* Top Header + Discipline Filter */}
      <div className="max-w-[1440px] mx-auto w-full px-5 sm:px-8 lg:px-12 pt-3 sm:pt-4 pb-2.5 border-b border-border flex flex-col md:flex-row md:items-end justify-between gap-2.5">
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
            {String(activeFilteredPos + 1).padStart(2, "0")} /{" "}
            {String(filteredWorks.length).padStart(2, "0")}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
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
                      setSelectedWorkId(nextList[0].id);
                      if (wallRef.current) {
                        wallRef.current.scrollTo({ left: 0, behavior: "smooth" });
                      }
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

          <div className="hidden sm:flex items-center gap-1 pl-2 border-l border-border">
            <button
              type="button"
              onClick={() => stepWork(-1)}
              aria-label="Previous work"
              className="h-8 w-8 flex items-center justify-center border border-border text-foreground hover:border-primary hover:text-primary transition-colors cursor-pointer"
            >
              <ChevronLeft size={14} />
            </button>
            <button
              type="button"
              onClick={() => stepWork(1)}
              aria-label="Next work"
              className="h-8 w-8 flex items-center justify-center border border-border text-foreground hover:border-primary hover:text-primary transition-colors cursor-pointer"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* ======================================================
          CENTER: ASYMMETRIC EXHIBITION WALL (TRUE ASPECT RATIOS)
         ====================================================== */}
      <div
        ref={wallRef}
        data-horizontal-scroll
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
        className="flex-1 min-h-0 w-full overflow-x-auto overflow-y-hidden no-scrollbar flex items-center px-6 sm:px-12 lg:px-20 gap-6 sm:gap-10 lg:gap-14 cursor-grab active:cursor-grabbing select-none"
      >
        {filteredWorks.map((work) => {
          const isActive = work.id === activeWork.id;
          const isPortrait = work.discipline === "gfx";
          const isDev = work.discipline === "dev";
          const isAmv = work.discipline === "amv";

          // Uniform gallery height adapting smoothly to viewport height so mobile has zero wasted vertical gap
          const frameSizeClass = isPortrait
            ? "w-[235px] sm:w-[255px] lg:w-[275px] h-[clamp(275px,47dvh,380px)]"
            : isAmv
            ? "w-[82vw] max-w-[360px] sm:max-w-none sm:w-[460px] lg:w-[560px] h-[clamp(275px,47dvh,380px)]"
            : "w-[80vw] max-w-[350px] sm:max-w-none sm:w-[435px] lg:w-[520px] h-[clamp(275px,47dvh,380px)]";

          return (
            <article
              key={work.id}
              ref={(el) => {
                cardRefs.current[work.id] = el;
              }}
              onClick={() => {
                if (dragStateRef.current.moved) return;
                if (isActive) {
                  setModalWork(work);
                } else {
                  selectAndCenter(work);
                }
              }}
              className={cn(
                "group relative flex-shrink-0 flex flex-col transition-opacity duration-300 cursor-pointer",
                isActive ? "opacity-100" : "opacity-80 hover:opacity-100"
              )}
            >
              {/* Top Plate Metadata */}
              <div className="flex items-center justify-between gap-3 mb-2 text-[10px] font-mono uppercase tracking-[0.18em]">
                <span className={cn("font-bold", isActive ? "text-primary" : "text-muted-foreground")}>
                  {work.index} — {work.disciplineLabel}
                </span>
                <span className="text-muted-foreground/70">{work.year}</span>
              </div>

              {/* True-Aspect Exhibition Frame */}
              <div
                className={cn(
                  "relative overflow-hidden border bg-card transition-colors duration-300",
                  frameSizeClass,
                  isActive
                    ? "border-primary shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)]"
                    : "border-border group-hover:border-foreground/40"
                )}
              >
                {/* Thin Browser Header for Engineering Projects */}
                {isDev && (
                  <div className="relative z-20 h-6 px-3 bg-background/95 border-b border-border flex items-center justify-between text-[9px] font-mono text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary/80" />
                      <span className="truncate">
                        github.com/Gansputra/{work.title.toLowerCase().replace(/\s+/g, "")}
                      </span>
                    </div>
                    <span className="uppercase tracking-wider text-primary">WEB</span>
                  </div>
                )}

                {/* Subtle Border Sweep on Active Exhibition Frame */}
                {isActive && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 inset-x-0 h-[1px] overflow-hidden z-30"
                  >
                    <div
                      className="border-sweep-bar h-full w-1/3"
                      style={{
                        background:
                          "linear-gradient(90deg, transparent, var(--primary), transparent)",
                      }}
                    />
                  </div>
                )}

                <div className={cn("relative w-full", isDev ? "h-[calc(100%-1.5rem)]" : "h-full")}>
                  <Image
                    src={work.image}
                    alt={work.title}
                    fill
                    sizes="(max-width: 640px) 85vw, (max-width: 1024px) 55vw, 540px"
                    className={cn(
                      "chromatic-hover transition-transform duration-700 group-hover:scale-[1.03]",
                      isDev ? "object-cover object-top" : "object-cover object-center"
                    )}
                  />
                </div>

                {/* Intentional Play / Inspect Badge when Active */}
                {isActive && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setModalWork(work);
                    }}
                    className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 bg-background/95 border border-border hover:border-primary text-[10px] font-mono font-semibold uppercase tracking-[0.14em] text-foreground hover:text-primary transition-colors cursor-pointer"
                  >
                    {isAmv ? (
                      <>
                        <Play size={11} fill="currentColor" />
                        <span>Play AMV</span>
                      </>
                    ) : isPortrait ? (
                      <>
                        <Maximize2 size={11} />
                        <span>Inspect</span>
                      </>
                    ) : (
                      <>
                        <ArrowUpRight size={12} />
                        <span>Dossier</span>
                      </>
                    )}
                  </button>
                )}
              </div>

              {/* Plate Title Caption */}
              <div className="mt-2.5 flex items-baseline justify-between gap-4 max-w-[300px] sm:max-w-none">
                <h3
                  data-text={work.title}
                  className={cn(
                    "glitch-title font-display font-bold text-sm sm:text-base tracking-tight truncate transition-colors",
                    isActive ? "text-foreground" : "text-foreground/75"
                  )}
                >
                  {work.title}
                </h3>
                <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider flex-shrink-0">
                  {work.tags[0]}
                </span>
              </div>
            </article>
          );
        })}
      </div>

      {/* ======================================================
          BOTTOM EDITORIAL ACTIVE WORK BAR
         ====================================================== */}
      <div className="max-w-[1440px] mx-auto w-full px-5 sm:px-8 lg:px-12 py-2.5 sm:py-3 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="min-w-0 max-w-2xl">
          <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.18em] text-primary">
            <span>{activeWork.subtitle}</span>
            <span className="text-border">•</span>
            <span className="text-muted-foreground truncate">
              {activeWork.tags.slice(0, 3).join(" / ")}
            </span>
          </div>
          <p className="text-xs text-muted-foreground truncate mt-0.5">
            {activeWork.description}
          </p>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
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
