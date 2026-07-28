import React, { useState } from "react";
import { Globe } from "lucide-react";
import { LANGUAGES } from "../i18n/translations.js";
import { useLanguage } from "../context/LanguageContext.jsx";

/**
 * variant="dark"  : pour usage sur fond sombre/photo (sidebar du hero)
 * variant="light" : pour usage sur fond clair (pages Projets/Contact/À propos)
 */
export default function LanguageSwitcher({ variant = "dark" }) {
  const { lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);

  const isDark = variant === "dark";

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        title="Changer de langue"
        className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition ${
          isDark ? "text-white/85 hover:bg-white/20" : "text-black/60 dark:text-white/70 hover:bg-black/5 dark:hover:bg-white/10"
        }`}
      >
        <Globe size={17} />
      </button>

      {open && (
        <>
          {/* Ferme le menu si on clique ailleurs */}
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute left-full ml-3 top-0 w-40 bg-white rounded-2xl shadow-2xl p-1.5 z-50 text-[#171520]">
            {LANGUAGES.map((l) => (
              <button
                key={l.code}
                onClick={() => {
                  setLang(l.code);
                  setOpen(false);
                }}
                className={`w-full text-left px-3 py-2 rounded-xl text-sm transition ${
                  lang === l.code ? "bg-black/5 font-semibold" : "hover:bg-black/[0.04]"
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}