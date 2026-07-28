import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Download, Eye } from "lucide-react";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { useLanguage } from "../context/LanguageContext.jsx";
import profilePhoto from "../images/profile.png";
import LanguageSwitcher from "../components/LanguageSwitcher.jsx";

// Photo de profil : remplace par ta vraie photo, exactement comme pour
// l'image de fond dans Home.jsx. Place ton fichier dans src/images/ puis :
// import profilePhoto from "../images/profile.jpg";
// et remplace PROFILE_PHOTO ci-dessous par profilePhoto.
const PROFILE_PHOTO = profilePhoto;

// CV : place ton fichier PDF dans le dossier public/ (ex: public/cv-astrel.pdf)
// puis remplace le chemin ci-dessous. Tant que le fichier n'existe pas, les
// boutons mèneront vers une page 404 — normal, il suffit d'ajouter le fichier.
const CV_PATH = "/cv-astrel-zalla-ngodi.pdf";

const SKILLS = [
  "React",
  "Laravel",
  "Cybersécurité",
  "Machine Learning",
  "Sécurité réseau (VLAN/ACL)",
  "Full-Stack",
];

export default function AboutPage() {
  const { t } = useLanguage();
  useDocumentTitle(t("about_title"));

  return (
    <div className="min-h-screen bg-white text-[#0d0e15] dark:bg-[#0d0e15] dark:text-white transition-colors">
      <header className="max-w-3xl mx-auto px-6 md:px-10 pt-10 pb-6 flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 text-sm text-black/60 dark:text-white/60 hover:text-black dark:hover:text-white transition"
        >
          <ArrowLeft size={16} />
          {t("nav_home")}
        </Link>
        <LanguageSwitcher variant="light" />
      </header>

      <main className="max-w-3xl mx-auto px-6 md:px-10 pb-24">
        {/* Photo + titre */}
        <div className="flex flex-col sm:flex-row items-center sm:items-center gap-6 mb-10 text-center sm:text-left">
          <img
            src={PROFILE_PHOTO}
            alt="Astrel du Chemin Zalla Ngodi"
            className="w-48 h-48 sm:w-56 sm:h-56 rounded-full object-cover border-2 border-black/10 dark:border-white/15 flex-shrink-0"
          />
          <div>
            <h1 className="font-serif text-3xl md:text-4xl font-medium">
              Astrel du Chemin Zalla Ngodi
            </h1>
            <p className="text-black/50 dark:text-white/50 text-sm mt-1">
              Développeur Full-Stack · Rabat, Maroc
            </p>
          </div>
        </div>

        {/* Boutons CV */}
        <div className="flex items-center gap-3 mb-12 flex-wrap">
          <a
            href={CV_PATH}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0d0e15] text-white dark:bg-white dark:text-[#0d0e15] font-medium text-sm hover:scale-105 transition"
          >
            <Eye size={16} />
            Voir mon CV
          </a>
          <a
            href={CV_PATH}
            download
            className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-black/20 dark:border-white/20 font-medium text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
          >
            <Download size={16} />
            Télécharger
          </a>
        </div>

        {/* ===== Qui je suis ===== */}
        <section className="mb-10">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-black/50 dark:text-white/50 mb-3">
            Qui je suis
          </h2>
          <p className="text-black/70 dark:text-white/70 leading-relaxed">
            Étudiant en Master 2 Information Systems &amp; Big Data à SupMTI, je
            m'intéresse particulièrement à la sécurité réseau, la
            cybersécurité et le machine learning, tout en développant des
            applications web complètes en full-stack. Basé à Rabat, au Maroc.
          </p>
        </section>

        {/* ===== Parcours ===== */}
        <section className="mb-10">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-black/50 dark:text-white/50 mb-3">
            Parcours
          </h2>
          <p className="text-black/70 dark:text-white/70 leading-relaxed">
            Master 2 Information Systems &amp; Big Data — SupMTI
          </p>
        </section>

        {/* ===== Compétences ===== */}
        <section className="mb-10">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-black/50 dark:text-white/50 mb-3">
            Compétences
          </h2>
          <div className="flex flex-wrap gap-2">
            {SKILLS.map((skill) => (
              <span
                key={skill}
                className="text-xs font-medium px-3 py-1.5 rounded-full bg-black/[0.04] dark:bg-white/[0.06] border border-black/10 dark:border-white/10"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* ===== En dehors du code ===== */}
        <section className="mb-10">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-black/50 dark:text-white/50 mb-3">
            En dehors du code
          </h2>
          <p className="text-black/70 dark:text-white/70 leading-relaxed">
            Passionné par le sport et la lecture, avec un intérêt marqué pour
            les technologies émergentes et le développement logiciel.
          </p>
        </section>

        <div className="flex items-center gap-4 flex-wrap mt-12">
          <Link
            to="/projects"
            className="px-6 py-3 rounded-full bg-[#0d0e15] text-white dark:bg-white dark:text-[#0d0e15] font-medium text-sm hover:scale-105 transition"
          >
            {t("nav_projects")}
          </Link>
          <Link
            to="/contact"
            className="px-6 py-3 rounded-full border border-black/20 dark:border-white/20 font-medium text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
          >
            {t("nav_contact")}
          </Link>
        </div>
      </main>
    </div>
  );
}