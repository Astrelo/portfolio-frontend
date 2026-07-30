import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Github, ImageOff } from "lucide-react";
import { PROJECTS, tp } from "../data/projects";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { useLanguage } from "../context/LanguageContext.jsx";
import LanguageSwitcher from "../components/LanguageSwitcher.jsx";

export default function ProjectsPage() {
  const { t, lang } = useLanguage();
  useDocumentTitle(t("projects_title"));

  return (
    <div className="min-h-screen bg-white text-[#0d0e15] dark:bg-[#0d0e15] dark:text-white transition-colors">
      <header className="max-w-6xl mx-auto px-6 md:px-10 pt-10 pb-6 flex items-center justify-between gap-4">
        <Link
          to="/"
          className="flex items-center gap-2 text-sm text-black/60 dark:text-white/60 hover:text-black dark:hover:text-white transition"
        >
          <ArrowLeft size={16} />
          {t("nav_home")}
        </Link>
        <div className="flex items-center gap-3">
          <LanguageSwitcher variant="light" />
          <Link
            to="/contact"
            className="text-sm font-medium px-5 py-2.5 rounded-full bg-[#0d0e15] text-white dark:bg-white dark:text-[#0d0e15] hover:scale-105 transition"
          >
            {t("nav_contact")}
          </Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 md:px-10 pb-24">
        <h1 className="font-serif text-4xl md:text-5xl font-medium mb-3">{t("projects_title")}</h1>
        <p className="text-black/60 dark:text-white/60 max-w-xl mb-12">
          {t("projects_subtitle")}
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROJECTS.map((project) => (
            <div
              key={project.slug}
              className="group rounded-3xl bg-black/[0.03] dark:bg-white/[0.04] border border-black/10 dark:border-white/10 overflow-hidden hover:border-black/20 dark:hover:border-white/20 transition flex flex-col"
            >
              {/* Vignette */}
              <div className="aspect-[16/10] bg-black/5 dark:bg-white/5 flex items-center justify-center overflow-hidden">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={tp(project.title, lang)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2 text-black/25 dark:text-white/25">
                    <ImageOff size={22} />
                    <span className="text-[11px]">{t("project_screenshot_soon")}</span>
                  </div>
                )}
              </div>

              <div className="p-6 flex flex-col flex-1">
                <span className="inline-block text-[11px] font-medium tracking-wide uppercase text-[#4c3bcf] dark:text-[#8b7cf6] bg-[#4c3bcf]/10 dark:bg-[#4c3bcf]/15 px-2.5 py-1 rounded-full mb-4 w-fit">
                  {tp(project.tag, lang)}
                </span>
                <h2 className="text-lg font-semibold mb-2">{tp(project.title, lang)}</h2>
                <p className="text-sm text-black/55 dark:text-white/55 leading-relaxed flex-1">
                  {tp(project.summary, lang)}
                </p>

                <div className="flex items-center justify-between mt-6 pt-4 border-t border-black/10 dark:border-white/10">
                  <span className="text-xs text-black/50 dark:text-white/50">{project.stack}</span>
                  <div className="flex items-center gap-2">
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={t("project_view_repo")}
                      className="w-8 h-8 rounded-full bg-black/5 dark:bg-white/10 flex items-center justify-center hover:bg-black/10 dark:hover:bg-white/20 transition"
                    >
                      <Github size={15} />
                    </a>
                    <Link
                      to={`/projects/${project.slug}`}
                      title={t("project_view_detail")}
                      className="w-8 h-8 rounded-full bg-black/5 dark:bg-white/10 flex items-center justify-center group-hover:bg-[#0d0e15] group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-[#0d0e15] transition"
                    >
                      <ArrowUpRight size={15} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}