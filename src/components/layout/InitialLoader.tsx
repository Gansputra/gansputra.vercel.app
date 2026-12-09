"use client";

import React, { useState } from "react";
import { SplashScreen } from "@/components/ui/SplashScreen";

export function InitialLoader({ children }: { children: React.ReactNode }) {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <div className="h-full w-full relative">
      {children}
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
    </div>
  );
}
