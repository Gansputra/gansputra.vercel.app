"use client";

import React from "react";
import { HorizontalShell } from "@/components/layout/HorizontalShell";
import { HeroSection } from "@/components/sections/HeroSection";
import { SelectedWorksSection } from "@/components/sections/SelectedWorksSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <HorizontalShell>
      <HeroSection />
      <SelectedWorksSection />
      <AboutSection />
      <ContactSection />
    </HorizontalShell>
  );
}
