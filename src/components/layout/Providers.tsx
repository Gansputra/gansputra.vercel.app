"use client";

import { ActiveSectionProvider } from "@/context/ActiveSectionContext";
import { SettingsProvider } from "@/context/SettingsContext";
import { PersonaProvider } from "@/context/PersonaContext";
import { LanguageProvider } from "@/context/LanguageContext";
import { ThemeProvider } from "next-themes";

export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
            <SettingsProvider>
                <LanguageProvider>
                    <PersonaProvider>
                        <ActiveSectionProvider>
                            {children}
                        </ActiveSectionProvider>
                    </PersonaProvider>
                </LanguageProvider>
            </SettingsProvider>
        </ThemeProvider>
    );
}
