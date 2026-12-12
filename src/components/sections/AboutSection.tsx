"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useActiveSection } from "@/context/ActiveSectionContext";
import { usePersona } from "@/context/PersonaContext";
import { useLanguage } from "@/context/LanguageContext";
import { GitHubPulse } from "@/components/ui/GitHubPulse";
import { siteConfig } from "@/config/siteConfig";
import { cn } from "@/lib/utils";

export const AboutSection = () => {
  const { goToIndex } = useActiveSection();
  const { persona } = usePersona();
  const { lang } = useLanguage();
  const isId = lang === "id";

  const disciplines = [
    {
      index: "01",
      title: "AMV Editor",
      timeline: isId ? "2023 — Sekarang • 3+ Tahun" : "2023 — Present • 3+ Years",
      desc: isId
        ? "Storytelling After Effects, sinkronisasi velocity flow, kompositing VFX, dan color grading sinematik."
        : "After Effects storytelling, velocity flow synchronization, VFX compositing, and cinematic color grading.",
    },
    {
      index: "02",
      title: "Visual Artist",
      timeline: isId ? "2023 — Sekarang • 3+ Tahun" : "2023 — Present • 3+ Years",
      desc: isId
        ? "Poster anime & otomotif kontras tinggi, tipografi editorial, dan sistem identitas visual kreator."
        : "High-contrast anime & automotive posters, editorial typography, and visual systems for digital creators.",
    },
    {
      index: "03",
      title: "Developer",
      timeline: isId ? "2025 — Sekarang • 1+ Tahun" : "2025 — Present • 1+ Years",
      desc: isId
        ? "Membangun aplikasi web responsif dan terstruktur rapi dengan Next.js, React, TypeScript, dan Python/Flask."
        : "Engineering responsive, maintainable web applications with Next.js, React, TypeScript, and Python/Flask.",
    },
  ];

  return (
    <section
      id="about"
      aria-label="Practice and Biography"
      className="w-screen h-full flex-shrink-0 pt-16 pb-[66px] sm:pb-[70px] px-5 sm:px-8 lg:px-12 flex items-center"
    >
      <div
        data-inner-scroll
        className="max-w-[1440px] mx-auto w-full max-h-full overflow-y-auto no-scrollbar py-6 sm:py-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Editorial Circular Portrait */}
          <div className="lg:col-span-5 flex flex-col items-center gap-4">
            <div className="relative w-full max-w-[340px] sm:max-w-[380px] aspect-square rounded-full bg-card border border-border overflow-hidden">
              <Image
                src="/profile.png"
                alt="Gansputra Portrait"
                fill
                sizes="(max-width: 1024px) 80vw, 380px"
                className="object-cover scale-[1.03]"
              />
            </div>
            <div className="flex items-center gap-3 text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
              <span className="text-foreground font-semibold">Gansputra</span>
              <span className="text-border">•</span>
              <span className="text-primary font-bold">Jakarta, ID</span>
            </div>

            {/* Minimal Editorial Social Links */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1 max-w-sm">
              {[
                {
                  label: "TikTok (@gstra.fx)",
                  href: siteConfig.links.tiktok,
                  highlight: persona === "gstrafx",
                },
                {
                  label: "YouTube (@gexvexedit)",
                  href: siteConfig.links.youtube,
                  highlight: persona === "gexvex",
                },
                {
                  label: "GitHub",
                  href: siteConfig.links.github,
                  highlight: persona === "gansputra",
                },
                {
                  label: "Pinterest",
                  href: siteConfig.links.pinterest,
                  highlight: persona === "gstrafx",
                },
                {
                  label: "Instagram",
                  href: siteConfig.links.instagram,
                  highlight: false,
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "inline-flex items-center gap-1 px-2.5 py-1 border text-[10px] font-mono uppercase tracking-[0.14em] transition-colors",
                    social.highlight
                      ? "border-primary text-primary font-semibold"
                      : "border-border text-muted-foreground hover:border-primary hover:text-foreground"
                  )}
                >
                  <span>{social.label}</span>
                  <ArrowUpRight size={11} />
                </a>
              ))}
            </div>
          </div>

          {/* Right: Editorial Biography & Three-Discipline Matrix */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.2em] text-primary">
                <span>03 / Practice</span>
                <span className="h-[1px] w-10 bg-border" aria-hidden="true" />
                <span className="text-muted-foreground">
                  {persona === "gstrafx"
                    ? "gstrafx / GFX"
                    : persona === "gexvex"
                    ? "GexVex / AMV"
                    : persona === "gansputra"
                    ? "Gansputra / Dev"
                    : "Biography"}
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-foreground leading-[0.98]">
                {isId ? (
                  <>
                    Di Balik Lensa
                    <br />
                    &amp; Baris Kode.
                  </>
                ) : (
                  <>
                    Behind the Lens
                    <br />
                    &amp; the Code.
                  </>
                )}
              </h2>

              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl">
                {isId ? (
                  <>
                    Saya <span className="text-foreground font-semibold">Gansputra</span>,
                    kreator multidisiplin yang menjembatani rekayasa perangkat lunak dengan
                    seni digital. Berawal dari video storytelling dan editing kinetik, lalu
                    berkembang membangun pengalaman web yang responsif dan bersih.
                  </>
                ) : (
                  <>
                    I&apos;m <span className="text-foreground font-semibold">Gansputra</span>, a
                    multidisciplinary creative bridging software engineering with cinematic
                    digital art. My journey began with video storytelling and kinetic
                    editing, which evolved into building responsive, cleanly architected
                    web experiences.
                  </>
                )}
              </p>
            </div>

            {/* Three Disciplines List */}
            <div className="border-t border-border">
              {disciplines.map((item) => (
                <div
                  key={item.index}
                  className="py-3.5 sm:py-4 border-b border-border grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                >
                  <div className="sm:col-span-5 flex items-baseline gap-3">
                    <span className="text-[11px] font-mono font-bold text-primary">
                      {item.index}
                    </span>
                    <div>
                      <h3 className="font-display font-bold text-sm sm:text-base text-foreground">
                        {item.title}
                      </h3>
                      <span className="block text-[10px] font-mono uppercase tracking-wider text-muted-foreground mt-0.5">
                        {item.timeline}
                      </span>
                    </div>
                  </div>
                  <p className="sm:col-span-7 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Live GitHub Telemetry Strip */}
            <GitHubPulse />

            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={() => goToIndex(3)}
                className="group inline-flex items-center gap-2.5 text-xs font-mono font-semibold uppercase tracking-[0.16em] text-foreground hover:text-primary transition-colors cursor-pointer"
              >
                <span>{isId ? "Lanjut ke Kontak" : "Proceed to Inquiries"}</span>
                <ArrowRight
                  size={14}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
