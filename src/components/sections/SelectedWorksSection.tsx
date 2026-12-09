"use client";

import React, { useMemo, useState } from "react";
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
import { cn } from "@/lib/utils";

const DISCIPLINE_LINKS: Record<
  WorkDiscipline,
  { label: string; href: string }
> = {
  amv: {
    label: "YouTube Channel (@gexvexedit)",
    href: "https://youtube.com/@gexvexedit",
  },
  gfx: {
    label: "Pinterest Full Gallery",
    href: "https://pin.it/o8f9moE93",
  },
  dev: {
    label: "GitHub Repositories (@gansputra)",
    href: "https://github.com/gansputra",
  },
};

export const SelectedWorksSection = () => {
  const { worksFilter: filter, setWorksFilter: setFilter } = useActiveSection();
  const { persona } = usePersona();
  const [selectedWorkId, setSelectedWorkId] = useState<string>(selectedWorks[0].id);
  const [modalWork, setModalWork] = useState<UnifiedWork | null>(null);
  const [stageImgIdx, setStageImgIdx] = useState<{ id: string; idx: number }>({
    id: "",
    idx: 0,
  });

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

  const stepWork = (delta: number) => {
    if (filteredWorks.length === 0) return;
    const nextPos =
      (activeFilteredPos + delta + filteredWorks.length) % filteredWorks.length;
    setSelectedWorkId(filteredWorks[nextPos].id);
  };

  const stageGallery =
    activeWork.gallery && activeWork.gallery.length > 0
      ? activeWork.gallery
      : [activeWork.image];
  const currentStageImage =
    stageImgIdx.id === activeWork.id && stageImgIdx.idx < stageGallery.length
      ? stageGallery[stageImgIdx.idx]
      : stageGallery[0];
  const currentStageImgNumber =
    stageImgIdx.id === activeWork.id && stageImgIdx.idx < stageGallery.length
      ? stageImgIdx.idx
      : 0;

  const filterTabs: { id: WorksFilter; label: string; count: number }[] = [
    { id: "all", label: "All", count: selectedWorks.length },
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
      aria-label="Selected Works"
      className="w-screen h-full flex-shrink-0 pt-16 pb-12 px-5 sm:px-8 lg:px-12 flex items-center"
    >
      <div className="max-w-[1440px] mx-auto w-full h-full flex flex-col justify-between py-4 sm:py-6 gap-4">
        {/* Top Header + Unified Discipline Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 pb-3 border-b border-border">
          <div className="flex items-baseline gap-4">
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-tight text-foreground leading-none">
              {persona === "gstrafx"
                ? "gstrafx — GFX"
                : persona === "gexvex"
                ? "GexVex — AMV"
                : persona === "gansputra"
                ? "Gansputra — Engineering"
                : "Selected Works"}
            </h2>
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
              {String(activeFilteredPos + 1).padStart(2, "0")} /{" "}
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
                      setSelectedWorkId(nextList[0].id);
                    }
                  }}
                  className={cn(
                    "px-3 py-1.5 text-[11px] font-mono uppercase tracking-[0.14em] border transition-colors whitespace-nowrap cursor-pointer",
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

        {/* Main Asymmetric Editorial Layout */}
        <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-stretch">
          {/* LEFT / DOMINANT FEATURE STAGE (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-4 min-h-0">
            {/* Dominant Visual Frame */}
            <div className="relative flex-1 min-h-[210px] sm:min-h-[260px] bg-[#070707] border border-border overflow-hidden group">
              <Image
                src={currentStageImage}
                alt={activeWork.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className={cn(
                  "transition-transform duration-500 group-hover:scale-[1.02]",
                  activeWork.discipline === "gfx" ? "object-contain p-2 sm:p-4" : "object-cover"
                )}
              />

              {/* Subtle bottom gradient for caption legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
              />

              {/* Top-left subtle discipline label */}
              <div className="absolute top-3 left-3 px-2.5 py-1 bg-background/90 border border-border text-[10px] font-mono uppercase tracking-[0.18em] text-foreground">
                <span className="text-primary font-bold mr-2">{activeWork.index}</span>
                {activeWork.disciplineLabel}
              </div>

              {/* Intentional Play / Inspect Trigger */}
              <button
                type="button"
                onClick={() => setModalWork(activeWork)}
                className="absolute bottom-3 right-3 inline-flex items-center gap-2 px-4 py-2 bg-foreground text-background hover:bg-primary hover:text-primary-foreground text-[11px] font-mono font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer shadow-lg"
              >
                {activeWork.discipline === "amv" ? (
                  <>
                    <Play size={13} fill="currentColor" />
                    <span>Play AMV</span>
                  </>
                ) : activeWork.discipline === "gfx" ? (
                  <>
                    <Maximize2 size={13} />
                    <span>Inspect Plate</span>
                  </>
                ) : (
                  <>
                    <ArrowUpRight size={14} />
                    <span>Open Dossier</span>
                  </>
                )}
              </button>

              {/* Multi-screenshot switcher for Dev projects */}
              {activeWork.discipline === "dev" && stageGallery.length > 1 && (
                <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-2.5 py-1.5 bg-background/85 border border-border">
                  {stageGallery.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setStageImgIdx({ id: activeWork.id, idx })}
                      aria-label={`Preview screenshot ${idx + 1}`}
                      className={cn(
                        "h-1.5 transition-all cursor-pointer",
                        idx === currentStageImgNumber
                          ? "w-5 bg-primary"
                          : "w-1.5 bg-muted-foreground/50 hover:bg-foreground"
                      )}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Editorial Caption & Metadata Row */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pt-1">
              <div className="space-y-1 max-w-2xl">
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-primary">
                  <span>{activeWork.subtitle}</span>
                  <span className="text-border">•</span>
                  <span className="text-muted-foreground">{activeWork.year}</span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-foreground tracking-tight leading-tight">
                  {activeWork.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                  {activeWork.description}
                </p>
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                {activeWork.repoLink && (
                  <a
                    href={activeWork.repoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 border border-border hover:border-primary text-[11px] font-mono uppercase tracking-wider text-foreground transition-colors"
                  >
                    <Github size={13} />
                    <span>Repo</span>
                  </a>
                )}

                <div className="flex items-center lg:hidden gap-1">
                  <button
                    type="button"
                    onClick={() => stepWork(-1)}
                    aria-label="Previous work"
                    className="p-2 border border-border text-foreground hover:border-primary cursor-pointer"
                  >
                    <ChevronLeft size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepWork(1)}
                    aria-label="Next work"
                    className="p-2 border border-border text-foreground hover:border-primary cursor-pointer"
                  >
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT / EDITORIAL ARCHIVE INDEX RAIL (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between min-h-0 border-t lg:border-t-0 lg:border-l border-border pt-3 lg:pt-0 lg:pl-6">
            {/* Scrollable Editorial List on Desktop, Horizontal Strip on Mobile */}
            <div
              data-inner-scroll
              className="flex lg:flex-col gap-2 lg:gap-0 overflow-x-auto lg:overflow-x-hidden lg:overflow-y-auto editorial-scroll pr-0 lg:pr-2 max-h-[88px] lg:max-h-full"
            >
              {filteredWorks.map((work) => {
                const isActive = work.id === activeWork.id;
                return (
                  <button
                    key={work.id}
                    type="button"
                    onClick={() => setSelectedWorkId(work.id)}
                    onDoubleClick={() => setModalWork(work)}
                    className={cn(
                      "group flex-shrink-0 lg:flex-shrink flex items-center justify-between gap-3 px-3 py-2.5 lg:py-3 border lg:border-0 lg:border-b border-border/70 transition-colors text-left cursor-pointer",
                      isActive
                        ? "bg-card border-primary lg:border-b-primary"
                        : "hover:bg-card/50"
                    )}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={cn(
                          "text-[10px] font-mono font-bold w-5 flex-shrink-0",
                          isActive ? "text-primary" : "text-muted-foreground"
                        )}
                      >
                        {work.index}
                      </span>

                      <div className="relative hidden sm:block w-11 h-8 bg-muted overflow-hidden flex-shrink-0 border border-border/60">
                        <Image
                          src={work.image}
                          alt={work.title}
                          fill
                          sizes="44px"
                          className="object-cover"
                        />
                      </div>

                      <div className="min-w-0">
                        <span
                          className={cn(
                            "block text-xs sm:text-sm font-display font-semibold truncate",
                            isActive ? "text-foreground" : "text-foreground/80 group-hover:text-foreground"
                          )}
                        >
                          {work.title}
                        </span>
                        <span className="hidden lg:block text-[10px] font-mono uppercase tracking-[0.14em] text-muted-foreground truncate">
                          {work.disciplineLabel} • {work.tags.slice(0, 2).join(" / ")}
                        </span>
                      </div>
                    </div>

                    <ArrowUpRight
                      size={13}
                      className={cn(
                        "hidden lg:block flex-shrink-0 transition-transform duration-200",
                        isActive
                          ? "text-primary translate-x-0.5 -translate-y-0.5"
                          : "text-muted-foreground/40 group-hover:text-foreground"
                      )}
                    />
                  </button>
                );
              })}
            </div>

            {/* Single Contextual Archive External Link */}
            <div className="hidden lg:flex items-center justify-between pt-3 mt-2 border-t border-border text-[11px] font-mono uppercase tracking-[0.14em]">
              <span className="text-muted-foreground">External Archive</span>
              <a
                href={disciplineArchiveLink.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-foreground hover:text-primary transition-colors"
              >
                <span>{disciplineArchiveLink.label}</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>
      </div>

      <WorkDetailModal work={modalWork} onClose={() => setModalWork(null)} />
    </section>
  );
};
