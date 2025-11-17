"use client";
import React, { createContext, useState, useContext, ReactNode } from "react";

type LangContextType = {
  lang: "en" | "ar";
  toggleLang: () => void;
};

const LangContext = createContext<LangContextType | undefined>(undefined);

export const useLang = () => {
  const context = useContext(LangContext);
  if (!context) throw new Error("useLang must be used within LangProvider");
  return context;
};

type LangProviderProps = {
  children: ReactNode;
};

export const LangProvider = ({ children }: LangProviderProps) => {
  const [lang, setLang] = useState<"en" | "ar">("en");

  const toggleLang = () => {
    setLang((prev) => (prev === "en" ? "ar" : "en"));
  };

  return (
    <LangContext.Provider value={{ lang, toggleLang }}>
      {children}
    </LangContext.Provider>
  );
};
