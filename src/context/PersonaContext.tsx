"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";

export type PersonaMode = "unified" | "gstrafx" | "gexvex" | "gansputra";

interface PersonaContextType {
  persona: PersonaMode;
  setPersona: (mode: PersonaMode) => void;
}

const PersonaContext = createContext<PersonaContextType | undefined>(undefined);

export const PersonaProvider = ({ children }: { children: ReactNode }) => {
  const [persona, setPersonaState] = useState<PersonaMode>("unified");

  const setPersona = useCallback((mode: PersonaMode) => {
    setPersonaState(mode);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.persona = persona;
    return () => {
      delete document.documentElement.dataset.persona;
    };
  }, [persona]);

  return (
    <PersonaContext.Provider value={{ persona, setPersona }}>
      {children}
    </PersonaContext.Provider>
  );
};

export const usePersona = () => {
  const context = useContext(PersonaContext);
  if (!context) {
    throw new Error("usePersona must be used within a PersonaProvider");
  }
  return context;
};
