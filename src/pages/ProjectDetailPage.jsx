import React from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Github, ImageOff } from "lucide-react";
import { PROJECTS, tp } from "../data/projects";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { useLanguage } from "../context/LanguageContext.jsx";
import LanguageSwitcher from "../components/LanguageSwitcher.jsx";

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = PROJECTS.find((p) => p.slug === slug);
  const { t, lang } = useLanguage();

  useDocumentTitle(project ? tp(project.title, lang) : t("notfound_title"));

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  return (
    <div className="min-h-screen bg-white text-[#0d0e15] dark:bg-[#0d0e15] dark:text-white transition-colors">
      <header className="max-w-3xl mx-auto px-6 md:px-10 pt-10 pb-6 flex items-center justify-between">
        <Link
          to="/projects"
          className="flex items-center gap-2 text-sm text-black/60 dark:text-white/60 hover:text-black dark:hover:text-white transition w-fit"
        >
          <ArrowLeft size={16} />
          {t("nav_projects")}
        </Link>
        <LanguageSwitcher variant="light" />
      </header>

      <main className="max-w-3xl mx-auto px-6 md:px-10 pb-24">
        <div className="aspect-[16/9] rounded-3xl bg-black/5 dark:bg-white/5 overflow-hidden mb-8 flex items-center justify-center">
          {project.image ? (
            <img src={project.image} alt={tp(project.title, lang)} className="w-full h-full object-cover" />
          ) : (
            <div className="flex flex-col items-center gap-2 text-black/25 dark:text-white/25">
              <ImageOff size={28} />
              <span className="text-xs">{t("project_screenshot_soon")}</span>
            </div>
          )}
        </div>

        <span className="inline-block text-[11px] font-medium tracking-wide uppercase text-[#4c3bcf] dark:text-[#8b7cf6] bg-[#4c3bcf]/10 dark:bg-[#4c3bcf]/15 px-2.5 py-1 rounded-full mb-4">
          {tp(project.tag, lang)}
        </span>
        <h1 className="font-serif text-3xl md:text-5xl font-medium mb-3">{tp(project.title, lang)}</h1>
        <p className="text-black/50 dark:text-white/50 text-sm mb-8">{project.stack}</p>

        <p className="text-black/70 dark:text-white/70 leading-relaxed text-base mb-10">
          {tp(project.description, lang)}
        </p>

        <div className="rounded-3xl bg-black/[0.03] dark:bg-white/[0.04] border border-black/10 dark:border-white/10 p-6 md:p-8">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-black/50 dark:text-white/50 mb-4">
            {t("project_key_points")}
          </h2>
          <ul className="space-y-3">
            {tp(project.highlights, lang).map((h) => (
              <li key={h} className="flex items-center gap-3 text-black/85 dark:text-white/85">
                <CheckCircle2 size={18} className="text-[#4c3bcf] dark:text-[#8b7cf6] flex-shrink-0" />
                {h}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex items-center gap-4 flex-wrap">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#0d0e15] text-white dark:bg-white dark:text-[#0d0e15] font-medium text-sm hover:scale-105 transition"
          >
            <Github size={16} />
            {t("project_view_repo")}
          </a>
          <Link
            to="/contact"
            className="px-6 py-3 rounded-full border border-black/20 dark:border-white/20 text-black dark:text-white font-medium text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
          >
            {t("project_discuss")}
          </Link>
          <Link
            to="/projects"
            className="px-6 py-3 rounded-full border border-black/20 dark:border-white/20 text-black dark:text-white font-medium text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
          >
            {t("project_see_others")}
          </Link>
        </div>
      </main>
    </div>
  );
}