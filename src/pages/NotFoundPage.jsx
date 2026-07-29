import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Compass } from "lucide-react";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { useLanguage } from "../context/LanguageContext.jsx";
import LanguageSwitcher from "../components/LanguageSwitcher.jsx";

export default function NotFoundPage() {
  const { t } = useLanguage();
  useDocumentTitle(t("notfound_title"));

  return (
    <div className="min-h-screen bg-white text-[#0d0e15] dark:bg-[#0d0e15] dark:text-white transition-colors flex flex-col items-center justify-center p-6 relative">
      <div className="absolute top-6 right-6">
        <LanguageSwitcher variant="light" />
      </div>
      <div className="text-center max-w-md">
        <div className="w-16 h-16 rounded-full bg-black/5 dark:bg-white/10 flex items-center justify-center mx-auto mb-6">
          <Compass size={28} className="text-[#4c3bcf] dark:text-[#8b7cf6]" />
        </div>
        <h1 className="font-serif text-3xl md:text-4xl font-medium mb-3">{t("notfound_title")}</h1>
        <p className="text-black/60 dark:text-white/60 leading-relaxed mb-8">
          {t("notfound_text")}
        </p>
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <Link
            to="/"
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#0d0e15] text-white dark:bg-white dark:text-[#0d0e15] font-medium text-sm hover:scale-105 transition"
          >
            <ArrowLeft size={16} />
            {t("notfound_back_home")}
          </Link>
          <Link
            to="/projects"
            className="px-6 py-3 rounded-full border border-black/20 dark:border-white/20 font-medium text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
          >
            {t("notfound_see_projects")}
          </Link>
        </div>
      </div>
    </div>
  );
}