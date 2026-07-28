import React, { createContext, useContext, useEffect, useState } from "react";
import { TRANSLATIONS, LANGUAGES } from "../i18n/translations.js";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    if (typeof window === "undefined") return "fr";
    return localStorage.getItem("portfolio-lang") || "fr";
  });

  useEffect(() => {
    const meta = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];
    document.documentElement.lang = lang;
    document.documentElement.dir = meta.dir;
    localStorage.setItem("portfolio-lang", lang);
  }, [lang]);

  // t("cle") -> texte traduit. t("cle", { query: "abc" }) -> remplace {query} dans le texte.
  function t(key, vars) {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.fr;
    let text = dict[key] ?? TRANSLATIONS.fr[key] ?? key;
    if (vars) {
      Object.entries(vars).forEach(([k, v]) => {
        text = text.replace(`{${k}}`, v);
      });
    }
    return text;
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage doit être utilisé à l'intérieur de <LanguageProvider>");
  return ctx;
}