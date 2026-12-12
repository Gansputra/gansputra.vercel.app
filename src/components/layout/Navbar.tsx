"use client";

import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useActiveSection } from "@/context/ActiveSectionContext";
import { usePersona, PersonaMode } from "@/context/PersonaContext";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

const PERSONA_OPTIONS: {
  id: PersonaMode;
  label: string;
  filter: "all" | "gfx" | "amv" | "dev";
}[] = [
  { id: "unified", label: "All", filter: "all" },
  { id: "gstrafx", label: "gstrafx", filter: "gfx" },
  { id: "gexvex", label: "GexVex", filter: "amv" },
  { id: "gansputra", label: "Gansputra", filter: "dev" },
];

export const Navbar = () => {
  const { activeIndex, goToIndex, setWorksFilter, sections } = useActiveSection();
  const { persona, setPersona } = usePersona();
  const { lang, toggleLang } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const getSectionLabel = (id: string, fallback: string) => {
    if (lang === "en") return fallback;
    if (id === "hero") return "Beranda";
    if (id === "works") return "Karya";
    if (id === "about") return "Praktik";
    if (id === "contact") return "Kontak";
    return fallback;
  };

  const handleNav = (index: number) => {
    goToIndex(index);
    setMobileMenuOpen(false);
  };

  const handlePersonaSelect = (option: (typeof PERSONA_OPTIONS)[number]) => {
    setPersona(option.id);
    setWorksFilter(option.filter);
  };

  const progressPercent = ((activeIndex + 1) / sections.length) * 100;

  const brandName =
    persona === "gstrafx"
      ? "GSTRAFX"
      : persona === "gexvex"
      ? "GEXVEX"
      : "GANSPUTRA";

  const brandSubtitle =
    persona === "gstrafx"
      ? "GFX Archive"
      : persona === "gexvex"
      ? "AMV Edits"
      : persona === "gansputra"
      ? "Engineering"
      : "Creative Archive";

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-14 sm:h-16 flex md:grid md:grid-cols-[1fr_auto_1fr] items-center justify-between gap-4">
        {/* Brand Wordmark (reflects active Identity) */}
        <button
          type="button"
          onClick={() => handleNav(0)}
          className="md:justify-self-start flex items-center gap-3 text-left group cursor-pointer"
        >
          <span
            className="w-2 h-2 bg-primary transition-transform duration-300 group-hover:scale-125"
            aria-hidden="true"
          />
          <span className="font-display font-bold text-sm sm:text-base tracking-[-0.02em] uppercase text-foreground">
            {brandName}
          </span>
          <span className="hidden xl:inline-block text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground pl-2 border-l border-border">
            {brandSubtitle}
          </span>
        </button>

        {/* Desktop Horizontal Navigation (always centered via grid middle track) */}
        <nav
          aria-label="Primary horizontal navigation"
          className="hidden md:flex md:justify-self-center items-center gap-1 lg:gap-2"
        >
          {sections.map((section, idx) => {
            const isActive = activeIndex === idx;
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => handleNav(idx)}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative px-3 py-2 text-xs font-mono uppercase tracking-[0.14em] transition-colors duration-200 cursor-pointer flex items-center gap-2",
                  isActive
                    ? "text-foreground font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <span className={cn("text-[10px]", isActive ? "text-primary" : "text-muted-foreground/60")}>
                  {section.index}
                </span>
                <span>{getSectionLabel(section.id, section.label)}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute bottom-0 left-3 right-3 h-[2px] bg-primary transition-transform duration-300 origin-left",
                    isActive ? "scale-x-100" : "scale-x-0"
                  )}
                />
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Identity Switcher + ThemeToggle */}
        <div className="md:justify-self-end flex items-center gap-2.5">
          <div
            role="group"
            aria-label="Switch identity"
            className="hidden sm:flex items-center border border-border bg-card/50 p-0.5"
          >
            {PERSONA_OPTIONS.map((opt) => {
              const isSelected = persona === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handlePersonaSelect(opt)}
                  className={cn(
                    "px-2.5 py-1 text-[10px] font-mono uppercase tracking-[0.12em] transition-colors cursor-pointer",
                    isSelected
                      ? "bg-primary text-primary-foreground font-bold"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={toggleLang}
            aria-label="Switch language"
            title={lang === "en" ? "Ganti ke Bahasa Indonesia" : "Switch to English"}
            className="h-9 px-2.5 border border-border text-[10px] font-mono font-bold uppercase tracking-[0.14em] text-foreground hover:border-primary hover:text-primary transition-colors cursor-pointer"
          >
            {lang.toUpperCase()}
          </button>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden h-9 w-9 flex items-center justify-center border border-border text-foreground hover:border-primary transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* Horizontal Progress Hairline */}
      <div className="h-[1px] w-full bg-transparent relative">
        <div
          className="h-[2px] bg-primary transition-all duration-500 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden absolute top-full inset-x-0 bg-background border-b border-border px-5 py-4 flex flex-col gap-2 shadow-2xl"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-1 border-b border-border">
            <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-muted-foreground">
              Identity
            </span>
            <div className="flex items-center border border-border p-0.5">
              {PERSONA_OPTIONS.map((opt) => {
                const isSelected = persona === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handlePersonaSelect(opt)}
                    className={cn(
                      "px-2 py-1 text-[10px] font-mono uppercase tracking-wider transition-colors cursor-pointer",
                      isSelected
                        ? "bg-primary text-primary-foreground font-bold"
                        : "text-muted-foreground"
                    )}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {sections.map((section, idx) => {
            const isActive = activeIndex === idx;
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => handleNav(idx)}
                className={cn(
                  "flex items-center justify-between px-3 py-2.5 text-xs font-mono uppercase tracking-[0.16em] border-b border-border/50 last:border-b-0 transition-colors text-left cursor-pointer",
                  isActive ? "text-primary font-bold" : "text-foreground/80"
                )}
              >
                <div className="flex items-center gap-3">
                  <span className="text-[10px] text-muted-foreground">{section.index}</span>
                  <span>{getSectionLabel(section.id, section.label)}</span>
                </div>
                {isActive && <span className="w-1.5 h-1.5 bg-primary" />}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
};
