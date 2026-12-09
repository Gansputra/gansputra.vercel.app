"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { createPortal } from "react-dom";
import {
  X,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Youtube,
  Music,
  Cpu,
} from "lucide-react";
import { UnifiedWork } from "@/types/work";
import { cn } from "@/lib/utils";

interface WorkDetailModalProps {
  work: UnifiedWork | null;
  onClose: () => void;
}

function getYoutubeEmbedUrl(url?: string): string | null {
  if (!url) return null;
  let videoId = "";
  if (url.includes("youtu.be/")) {
    videoId = url.split("youtu.be/")[1].split(/[?#]/)[0];
  } else if (url.includes("v=")) {
    videoId = url.split("v=")[1].split("&")[0];
  }
  return videoId ? `https://www.youtube.com/embed/${videoId}?autoplay=1` : null;
}

const emptySubscribe = () => () => {};

export const WorkDetailModal = ({ work, onClose }: WorkDetailModalProps) => {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [galleryState, setGalleryState] = useState<{ workId: string; index: number }>({
    workId: "",
    index: 0,
  });

  // Lock horizontal shell keyboard/wheel navigation while modal is open
  useEffect(() => {
    if (work) {
      document.body.dataset.modalOpen = "true";
    } else {
      delete document.body.dataset.modalOpen;
    }
    return () => {
      delete document.body.dataset.modalOpen;
    };
  }, [work]);

  const images =
    work?.gallery && work.gallery.length > 0
      ? work.gallery
      : work?.image
      ? [work.image]
      : [];

  const activeWorkId = work?.id ?? "";
  const imageIndex =
    galleryState.workId === activeWorkId && galleryState.index < images.length
      ? galleryState.index
      : 0;

  useEffect(() => {
    if (!work) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft" && images.length > 1) {
        setGalleryState((prev) => {
          const cur = prev.workId === work.id ? prev.index : 0;
          return { workId: work.id, index: (cur - 1 + images.length) % images.length };
        });
      } else if (e.key === "ArrowRight" && images.length > 1) {
        setGalleryState((prev) => {
          const cur = prev.workId === work.id ? prev.index : 0;
          return { workId: work.id, index: (cur + 1) % images.length };
        });
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [work, images.length, onClose]);

  if (!mounted || !work) return null;

  const embedUrl = work.discipline === "amv" ? getYoutubeEmbedUrl(work.videoUrl) : null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${work.title} details`}
      className="fixed inset-0 z-[1000] flex items-center justify-center p-4 sm:p-6 bg-background/90 backdrop-blur-md"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 cursor-zoom-out"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-4xl max-h-[90dvh] overflow-y-auto editorial-scroll bg-card border border-border shadow-2xl animate-modal-in">
        {/* Sticky Top Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 sm:px-7 py-3.5 bg-card/95 backdrop-blur-md border-b border-border">
          <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.18em]">
            <span className="text-primary font-bold">{work.index}</span>
            <span className="text-border">/</span>
            <span className="text-muted-foreground">{work.disciplineLabel}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="h-8 w-8 flex items-center justify-center border border-border text-foreground hover:border-primary hover:text-primary transition-colors cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        {/* Dominant Media Stage */}
        {work.discipline === "amv" && embedUrl ? (
          <div className="relative aspect-video w-full bg-black border-b border-border">
            <iframe
              src={embedUrl}
              title={work.title}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <div className="relative aspect-video w-full bg-[#070707] border-b border-border overflow-hidden">
            <Image
              src={images[imageIndex]}
              alt={`${work.title} preview ${imageIndex + 1}`}
              fill
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-contain"
            />

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setGalleryState({
                      workId: work.id,
                      index: (imageIndex - 1 + images.length) % images.length,
                    })
                  }
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 h-9 w-9 flex items-center justify-center bg-background/85 border border-border text-foreground hover:border-primary hover:text-primary transition-colors cursor-pointer"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setGalleryState({
                      workId: work.id,
                      index: (imageIndex + 1) % images.length,
                    })
                  }
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 h-9 w-9 flex items-center justify-center bg-background/85 border border-border text-foreground hover:border-primary hover:text-primary transition-colors cursor-pointer"
                >
                  <ChevronRight size={18} />
                </button>
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1 bg-background/85 border border-border">
                  {images.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setGalleryState({ workId: work.id, index: idx })}
                      aria-label={`Screenshot ${idx + 1}`}
                      className={cn(
                        "h-1.5 transition-all cursor-pointer",
                        idx === imageIndex ? "w-5 bg-primary" : "w-1.5 bg-muted-foreground/40"
                      )}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {/* Editorial Details Body */}
        <div className="p-5 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-border">
            <div className="space-y-1">
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-primary">
                {work.subtitle} • {work.year}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
                {work.title}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {work.videoUrl && (
                <a
                  href={work.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-foreground text-background hover:bg-primary hover:text-primary-foreground text-xs font-mono font-semibold uppercase tracking-[0.14em] transition-colors"
                >
                  <Youtube size={15} />
                  <span>Open on YouTube</span>
                </a>
              )}
              {work.repoLink && (
                <a
                  href={work.repoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-foreground text-background hover:bg-primary hover:text-primary-foreground text-xs font-mono font-semibold uppercase tracking-[0.14em] transition-colors"
                >
                  <Github size={15} />
                  <span>GitHub Repo</span>
                </a>
              )}
              {work.demoLink && (
                <a
                  href={work.demoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 border border-border hover:border-primary text-xs font-mono font-semibold uppercase tracking-[0.14em] text-foreground transition-colors"
                >
                  <span>Live Demo</span>
                  <ExternalLink size={14} />
                </a>
              )}
            </div>
          </div>

          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            {work.overview || work.description}
          </p>

          {/* Discipline-specific Metadata */}
          {work.discipline === "amv" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 border border-border bg-background/40">
                <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.18em] text-muted-foreground mb-1">
                  <Music size={12} className="text-primary" />
                  <span>Soundtrack</span>
                </div>
                <p className="text-sm font-medium text-foreground">{work.music}</p>
              </div>
              <div className="p-4 border border-border bg-background/40">
                <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.18em] text-muted-foreground mb-1">
                  <Cpu size={12} className="text-primary" />
                  <span>Software</span>
                </div>
                <p className="text-sm font-medium text-foreground">{work.software}</p>
              </div>
            </div>
          )}

          {work.discipline === "dev" && (
            <div className="space-y-4 pt-2">
              {work.problem && (
                <div className="p-4 border border-border bg-background/40 space-y-1">
                  <span className="block text-[10px] font-mono uppercase tracking-[0.18em] text-primary">
                    Problem &amp; Motivation
                  </span>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {work.problem}
                  </p>
                </div>
              )}

              {work.features && work.features.length > 0 && (
                <div className="p-4 border border-border bg-background/40 space-y-2">
                  <span className="block text-[10px] font-mono uppercase tracking-[0.18em] text-primary">
                    Key Features
                  </span>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {work.features.map((feat, i) => (
                      <li key={i} className="text-xs sm:text-sm text-muted-foreground flex items-start gap-2">
                        <span className="mt-1.5 w-1 h-1 bg-primary flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {work.contribution && (
                <div className="p-4 border border-border bg-background/40 space-y-1">
                  <span className="block text-[10px] font-mono uppercase tracking-[0.18em] text-primary">
                    Contribution — {work.role}
                  </span>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {work.contribution}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Tags Strip */}
          <div className="flex flex-wrap gap-2 pt-2">
            {work.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 border border-border text-[10px] font-mono uppercase tracking-wider text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

