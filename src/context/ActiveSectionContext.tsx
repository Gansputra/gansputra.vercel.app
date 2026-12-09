"use client";

import React, { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { WorkDiscipline } from "@/types/work";

export type WorksFilter = "all" | WorkDiscipline;

export interface SectionMeta {
  id: string;
  index: string;
  label: string;
}

export const PORTFOLIO_SECTIONS: SectionMeta[] = [
  { id: "hero", index: "01", label: "Index" },
  { id: "works", index: "02", label: "Selected Works" },
  { id: "about", index: "03", label: "Practice" },
  { id: "contact", index: "04", label: "Contact" },
];

interface ActiveSectionContextType {
  activeSection: string;
  activeIndex: number;
  worksFilter: WorksFilter;
  setWorksFilter: (filter: WorksFilter) => void;
  setActiveSection: (section: string) => void;
  goToIndex: (index: number) => void;
  goToWorksWithFilter: (filter: WorksFilter) => void;
  nextSection: () => void;
  prevSection: () => void;
  sections: SectionMeta[];
}

const ActiveSectionContext = createContext<ActiveSectionContextType | undefined>(undefined);

export const ActiveSectionProvider = ({ children }: { children: ReactNode }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [worksFilter, setWorksFilter] = useState<WorksFilter>("all");

  const goToIndex = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(PORTFOLIO_SECTIONS.length - 1, index));
    setActiveIndex(clamped);
  }, []);

  const goToWorksWithFilter = useCallback((filter: WorksFilter) => {
    setWorksFilter(filter);
    setActiveIndex(1);
  }, []);

  const setActiveSection = useCallback((sectionId: string) => {
    const foundIndex = PORTFOLIO_SECTIONS.findIndex((s) => s.id === sectionId);
    if (foundIndex !== -1) {
      setActiveIndex(foundIndex);
    } else if (sectionId === "amvs") {
      setWorksFilter("amv");
      setActiveIndex(1);
    } else if (sectionId === "gfx") {
      setWorksFilter("gfx");
      setActiveIndex(1);
    } else if (sectionId === "projects") {
      setWorksFilter("dev");
      setActiveIndex(1);
    }
  }, []);

  const nextSection = useCallback(() => {
    setActiveIndex((prev) => Math.min(PORTFOLIO_SECTIONS.length - 1, prev + 1));
  }, []);

  const prevSection = useCallback(() => {
    setActiveIndex((prev) => Math.max(0, prev - 1));
  }, []);

  const activeSection = PORTFOLIO_SECTIONS[activeIndex]?.id ?? "hero";

  return (
    <ActiveSectionContext.Provider
      value={{
        activeSection,
        activeIndex,
        worksFilter,
        setWorksFilter,
        setActiveSection,
        goToIndex,
        goToWorksWithFilter,
        nextSection,
        prevSection,
        sections: PORTFOLIO_SECTIONS,
      }}
    >
      {children}
    </ActiveSectionContext.Provider>
  );
};

export const useActiveSection = () => {
  const context = useContext(ActiveSectionContext);
  if (!context) {
    throw new Error("useActiveSection must be used within an ActiveSectionProvider");
  }
  return context;
};
