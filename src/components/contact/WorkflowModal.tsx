"use client";

import React, { useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const emptySubscribe = () => () => {};

interface WorkflowModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WorkflowModal = ({ isOpen, onClose }: WorkflowModalProps) => {
  const { lang } = useLanguage();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    if (isOpen) {
      document.body.dataset.modalOpen = "true";
    } else {
      delete document.body.dataset.modalOpen;
    }
    return () => {
      delete document.body.dataset.modalOpen;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!mounted || !isOpen) return null;

  const isId = lang === "id";

  const steps = isId
    ? [
        {
          num: "01",
          title: "Brief & Referensi",
          desc: "Diskusi tujuan proyek, referensi visual/audio, target waktu, dan ruang lingkup.",
        },
        {
          num: "02",
          title: "Konsep & Draft Awal",
          desc: "Pembuatan preview layout, pacing/sync awal (AMV), atau arsitektur dasar (Web).",
        },
        {
          num: "03",
          title: "Revisi Terarah",
          desc: "Penyempurnaan detail warna, tipografi, transisi, atau fitur sesuai masukan Anda.",
        },
        {
          num: "04",
          title: "Final Delivery",
          desc: "Pengiriman aset bersih siap pakai dan dukungan serah terima teknis.",
        },
      ]
    : [
        {
          num: "01",
          title: "Brief & References",
          desc: "Align on project goals, visual/audio references, timeline, and scope.",
        },
        {
          num: "02",
          title: "Concept & First Draft",
          desc: "Initial composition, beat-sync cut (AMV), or core interactive prototype (Web).",
        },
        {
          num: "03",
          title: "Focused Revisions",
          desc: "Targeted polish on pacing, typography, color grading, or application behavior.",
        },
        {
          num: "04",
          title: "Final Delivery",
          desc: "Clean production deliverables tailored to your platform and handoff.",
        },
      ];

  const deliverables = [
    {
      tag: "GSTRAFX / GFX",
      items: isId
        ? "PNG/JPG Resolusi Tinggi • Siap Cetak / Sosmed • File PSD jika dibutuhkan"
        : "High-Res PNG/JPG • Print & Social Ready • Layered PSD on request",
    },
    {
      tag: "GEXVEX / AMV",
      items: isId
        ? "Render MP4 / High-Bitrate • Audio Sync & Color Graded • Format 16:9 / 9:16"
        : "High-Bitrate MP4 Render • Beat-Synced & Graded • 16:9 or 9:16",
    },
    {
      tag: "GANSPUTRA / WEB",
      items: isId
        ? "Source Code GitHub Bersih • Next.js / TypeScript / Python • Siap Deploy Vercel"
        : "Clean GitHub Source • Next.js / TypeScript / Python • Vercel Ready",
    },
  ];

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isId ? "Alur Kerja & FAQ Komisi" : "Commission Workflow and FAQ"}
      className="fixed inset-0 z-[1000] flex items-center justify-center p-4 sm:p-6 bg-background/90 backdrop-blur-md"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 cursor-zoom-out"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-2xl max-h-[88dvh] overflow-y-auto editorial-scroll bg-card border border-border shadow-2xl animate-modal-in">
        <div className="sticky top-0 z-10 flex items-center justify-between px-5 sm:px-7 py-4 bg-card/95 backdrop-blur-md border-b border-border">
          <div className="text-[11px] font-mono uppercase tracking-[0.2em]">
            <span className="text-primary font-bold">
              {isId ? "Alur Kerja" : "Workflow"}
            </span>
            <span className="text-muted-foreground ml-2">
              {isId ? "• Estimasi & Deliverables" : "• Process & Deliverables"}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close workflow dialog"
            className="h-8 w-8 flex items-center justify-center border border-border text-foreground hover:border-primary hover:text-primary transition-colors cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        <div className="p-5 sm:p-7 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {steps.map((step) => (
              <div key={step.num} className="p-4 border border-border bg-background/40 space-y-1.5">
                <span className="text-[10px] font-mono font-bold text-primary uppercase tracking-[0.2em]">
                  {step.num}
                </span>
                <h3 className="font-display font-bold text-base text-foreground">
                  {step.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-2.5">
            <span className="block text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
              {isId ? "Format Hasil Akhir" : "Deliverables by Discipline"}
            </span>
            <div className="border-t border-border">
              {deliverables.map((del) => (
                <div
                  key={del.tag}
                  className="py-3 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4"
                >
                  <span className="text-[11px] font-mono font-bold text-primary uppercase tracking-wider">
                    {del.tag}
                  </span>
                  <span className="text-xs text-muted-foreground">{del.items}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

