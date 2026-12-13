"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Lang = "en" | "zh" | "ja";

interface LangContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  locale: string;
}

const LangContext = createContext<LangContextValue>({
  lang: "en",
  setLang: () => {},
  locale: "en-US",
});

const LOCALE_MAP: Record<Lang, string> = {
  en: "en-US",
  zh: "zh-CN",
  ja: "ja-JP",
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("silvercalc_lang") as Lang | null;
      if (saved === "en" || saved === "zh" || saved === "ja") {
        setLangState(saved);
      }
    } catch {
      // ignore
    }
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem("silvercalc_lang", next);
    } catch {
      // ignore
    }
  };

  return (
    <LangContext.Provider value={{ lang, setLang, locale: LOCALE_MAP[lang] }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
