import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Download, Eye } from "lucide-react";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { useLanguage } from "../context/LanguageContext.jsx";
import profilePhoto from "../images/profile.png";
import LanguageSwitcher from "../components/LanguageSwitcher.jsx";

const PROFILE_PHOTO = profilePhoto;
const CV_PATH = "/cv_zalla_astrel.pdf";

const SKILLS = [
  "Laravel",
  "React",
  "PHP",
  "JavaScript",
  "TypeScript",
  "Python",
  "MySQL",
  "REST API",
  "Tailwind CSS",
  "Machine Learning",
  "Big Data",
  "Apache Spark",
  "Hadoop",
  "Kafka",
  "Cybersecurity",
  "Network Security",
  "Cisco Networking",
  "Linux",
  "Docker",
  "Git & GitHub",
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

        {/* Profile */}
        <div className="flex flex-col sm:flex-row items-center gap-6 mb-10 text-center sm:text-left">

          <img
            src={PROFILE_PHOTO}
            alt="Astrel du Chemin Zalla Ngodi"
            className="w-48 h-48 sm:w-56 sm:h-56 rounded-full object-cover border-2 border-black/10 dark:border-white/15"
          />

          <div>

            <h1 className="font-serif text-3xl md:text-4xl font-medium">
              Astrel du Chemin Zalla Ngodi
            </h1>

            <p className="text-black/50 dark:text-white/50 text-sm mt-2">
              Full-Stack Developer • Cybersecurity • Big Data • Rabat, Morocco
            </p>

          </div>

        </div>

        {/* CV */}

        <div className="flex items-center gap-3 mb-12 flex-wrap">

          <a
            href={CV_PATH}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              e.preventDefault();
              window.open(CV_PATH, "_blank", "noopener,noreferrer");
            }}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0d0e15] text-white dark:bg-white dark:text-[#0d0e15] font-medium text-sm hover:scale-105 transition"
          >
            <Eye size={16} />
            View Resume
          </a>

          <a
            href={CV_PATH}
            download
            className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-black/20 dark:border-white/20 font-medium text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
          >
            <Download size={16} />
            Download PDF
          </a>

        </div>

        {/* About */}

        <section className="mb-10">

          <h2 className="text-sm font-semibold uppercase tracking-wide text-black/50 dark:text-white/50 mb-3">
            About Me
          </h2>

          <p className="text-black/70 dark:text-white/70 leading-relaxed">

            I am a Full-Stack Developer and Master's student in Information
            Systems & Big Data at SupMTI. My main interests are web
            development, cybersecurity, networking, machine learning and data
            engineering.

            <br /><br />

            I enjoy building modern and scalable web applications using
            Laravel and React while integrating intelligent solutions that
            solve real-world problems. I am continuously learning new
            technologies and improving my software engineering skills through
            freelance projects and personal research.

          </p>

        </section>

        {/* Education */}

        <section className="mb-10">

          <h2 className="text-sm font-semibold uppercase tracking-wide text-black/50 dark:text-white/50 mb-3">
            Education
          </h2>

          <p className="text-black/70 dark:text-white/70 leading-relaxed">

            <strong>Master's Degree in Information Systems & Big Data</strong>

            <br />

            SupMTI – Rabat, Morocco

            <br /><br />

            <strong>Bachelor's Degree in Computer Systems Engineering</strong>

          </p>

        </section>

        {/* Skills */}

        <section className="mb-10">

          <h2 className="text-sm font-semibold uppercase tracking-wide text-black/50 dark:text-white/50 mb-3">
            Technical Skills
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

        {/* Beyond Coding */}

        <section className="mb-10">

          <h2 className="text-sm font-semibold uppercase tracking-wide text-black/50 dark:text-white/50 mb-3">
            Beyond Coding
          </h2>

          <p className="text-black/70 dark:text-white/70 leading-relaxed">

            Outside software development, I enjoy exploring cybersecurity,
            artificial intelligence and emerging technologies. I also dedicate
            time to improving my English, contributing to personal projects
            and continuously expanding my technical knowledge.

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