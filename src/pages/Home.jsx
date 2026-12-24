import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import backgroundImage from "../images/image.png";
import backgroundImage1 from "../images/images.png";
import profilePhoto from "../images/profile.png";
import {
  Home,
  Search,
  FolderGit2,
  Newspaper,
  Github,
  Linkedin,
  Moon,
  SunMedium,
  Globe,
  X,
  Network,
  ShieldCheck,
  Code,
  Brain,
  GraduationCap,
  Download,
  ArrowRight,
  ArrowUpRight,
  Mail,
  MapPin,
  ImageOff,
} from "lucide-react";
import { PROJECTS, tp } from "../data/projects";
import { LANGUAGES } from "../i18n/translations.js";
import { useTheme } from "../context/ThemeContext.jsx";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { useLanguage } from "../context/LanguageContext.jsx";
import { useVisitCount } from "../hooks/useVisitCount.js";

const GITHUB_URL = "https://github.com/Astrelo";
const LINKEDIN_URL = "https://www.linkedin.com/in/astrel-du-chemin-zalla-ngodi-4b44a727a/";
const EMAIL = "zallaastrel@gmail.com";
const CV_PATH = "/cv_zalla_astrel.pdf";

/* ---------- Textes de cette page (5 langues) ---------- */

const H = {
  fr: {
    place: "Rabat, Maroc",
    hero_l1: "Systèmes, réseaux",
    hero_l2: "& cybersécurité",
    hero_intro:
      "Étudiant en Master 2 Administrateur systèmes et réseaux à SupMTI, je me forme à la conception et à la sécurisation des infrastructures réseau, et j'ai réalisé plusieurs applications web en complément.",
    nav_skills: "Compétences",
    nav_journey: "Parcours",
    cta_projects: "Voir mes projets",
    cta_cv: "Télécharger mon CV",
    stat_projects: "Projets",
    stat_domains: "Domaines",
    skills_title: "Compétences",
    skills_sub: "Ce que je pratique au quotidien, des réseaux au développement web.",
    cat_net: "Réseaux",
    cat_sec: "Cybersécurité",
    cat_dev: "Développement",
    cat_data: "Data & IA",
    view_all: "Voir tous les projets",
    journey_title: "Parcours",
    j1_title: "Master 2 — Administrateur systèmes et réseaux",
    j1_date: "2026 — en cours",
    j2_title: "Master 1 — Systèmes d'Information et Big Data",
    j2_date: "Terminé",
    cta_title: "Travaillons ensemble",
    cta_text: "Un stage, un projet, une question ? Je réponds avec plaisir.",
    cta_write: "M'écrire",
    footer_visits: "visites",
    theme: "Changer de thème",
    language: "Langue",
  },
  en: {
    place: "Rabat, Morocco",
    hero_l1: "Systems, networks",
    hero_l2: "& cybersecurity",
    hero_intro:
      "Master's student in Systems and Network Administration at SupMTI, I am training in designing and securing network infrastructures, and I have built several web applications alongside.",
    nav_skills: "Skills",
    nav_journey: "Journey",
    cta_projects: "View my projects",
    cta_cv: "Download my CV",
    stat_projects: "Projects",
    stat_domains: "Areas",
    skills_title: "Skills",
    skills_sub: "What I work with day to day, from networks to web development.",
    cat_net: "Networks",
    cat_sec: "Cybersecurity",
    cat_dev: "Development",
    cat_data: "Data & AI",
    view_all: "View all projects",
    journey_title: "Journey",
    j1_title: "Master 2 — Systems and Network Administration",
    j1_date: "2026 — ongoing",
    j2_title: "Master 1 — Information Systems and Big Data",
    j2_date: "Completed",
    cta_title: "Let's work together",
    cta_text: "An internship, a project, a question? I'm happy to answer.",
    cta_write: "Write to me",
    footer_visits: "visits",
    theme: "Toggle theme",
    language: "Language",
  },
  ar: {
    place: "الرباط، المغرب",
    hero_l1: "الأنظمة والشبكات",
    hero_l2: "والأمن السيبراني",
    hero_intro:
      "طالب ماستر 2 في إدارة الأنظمة والشبكات في SupMTI، أتكوّن في تصميم البنى التحتية للشبكات وتأمينها، وقد أنجزت عدة تطبيقات ويب إلى جانب ذلك.",
    nav_skills: "المهارات",
    nav_journey: "المسار",
    cta_projects: "عرض مشاريعي",
    cta_cv: "تحميل سيرتي الذاتية",
    stat_projects: "مشاريع",
    stat_domains: "مجالات",
    skills_title: "المهارات",
    skills_sub: "ما أعمل به يوميًا، من الشبكات إلى تطوير الويب.",
    cat_net: "الشبكات",
    cat_sec: "الأمن السيبراني",
    cat_dev: "التطوير",
    cat_data: "البيانات والذكاء الاصطناعي",
    view_all: "عرض جميع المشاريع",
    journey_title: "المسار",
    j1_title: "ماستر 2 — إدارة الأنظمة والشبكات",
    j1_date: "2026 — مستمر",
    j2_title: "ماستر 1 — نظم المعلومات والبيانات الضخمة",
    j2_date: "مكتمل",
    cta_title: "لنعمل معًا",
    cta_text: "تدريب، مشروع، أو سؤال؟ يسعدني الرد.",
    cta_write: "راسلني",
    footer_visits: "زيارة",
    theme: "تغيير المظهر",
    language: "اللغة",
  },
  es: {
    place: "Rabat, Marruecos",
    hero_l1: "Sistemas, redes",
    hero_l2: "y ciberseguridad",
    hero_intro:
      "Estudiante de Máster 2 en Administración de Sistemas y Redes en SupMTI, me formo en el diseño y la protección de infraestructuras de red, y he realizado varias aplicaciones web como complemento.",
    nav_skills: "Competencias",
    nav_journey: "Trayectoria",
    cta_projects: "Ver mis proyectos",
    cta_cv: "Descargar mi CV",
    stat_projects: "Proyectos",
    stat_domains: "Áreas",
    skills_title: "Competencias",
    skills_sub: "Con lo que trabajo a diario, de las redes al desarrollo web.",
    cat_net: "Redes",
    cat_sec: "Ciberseguridad",
    cat_dev: "Desarrollo",
    cat_data: "Datos e IA",
    view_all: "Ver todos los proyectos",
    journey_title: "Trayectoria",
    j1_title: "Máster 2 — Administración de Sistemas y Redes",
    j1_date: "2026 — en curso",
    j2_title: "Máster 1 — Sistemas de Información y Big Data",
    j2_date: "Finalizado",
    cta_title: "Trabajemos juntos",
    cta_text: "¿Unas prácticas, un proyecto, una pregunta? Encantado de responder.",
    cta_write: "Escríbeme",
    footer_visits: "visitas",
    theme: "Cambiar tema",
    language: "Idioma",
  },
  zh: {
    place: "摩洛哥拉巴特",
    hero_l1: "系统、网络",
    hero_l2: "与网络安全",
    hero_intro:
      "SupMTI 系统与网络管理方向硕士二年级学生，专注学习网络基础设施的设计与安全加固，并另外完成了多个网络应用项目。",
    nav_skills: "技能",
    nav_journey: "经历",
    cta_projects: "查看我的项目",
    cta_cv: "下载我的简历",
    stat_projects: "个项目",
    stat_domains: "个领域",
    skills_title: "技能",
    skills_sub: "我日常使用的技术，从网络到网页开发。",
    cat_net: "网络",
    cat_sec: "网络安全",
    cat_dev: "开发",
    cat_data: "数据与人工智能",
    view_all: "查看所有项目",
    journey_title: "经历",
    j1_title: "硕士二年级 — 系统与网络管理",
    j1_date: "2026 — 至今",
    j2_title: "硕士一年级 — 信息系统与大数据",
    j2_date: "已完成",
    cta_title: "一起合作吧",
    cta_text: "实习、项目或任何问题？我很乐意回复。",
    cta_write: "给我写信",
    footer_visits: "次访问",
    theme: "切换主题",
    language: "语言",
  },
};

/* ---------- Compétences (noms de technos identiques dans toutes les langues) ---------- */

const SKILLS = [
  { key: "cat_net", icon: Network, items: ["Cisco IOS", "VLAN", "ACL", "FortiGate", "GNS3", "Zabbix"] },
  { key: "cat_sec", icon: ShieldCheck, items: ["Snort IDS", "SIEM", "Kali Linux"] },
  { key: "cat_dev", icon: Code, items: ["Laravel", "React", "PHP", "JavaScript", "Tailwind CSS"] },
  { key: "cat_data", icon: Brain, items: ["Python", "Machine Learning", "Random Forest"] },
];

/* ---------- Page ---------- */

export default function HomePage() {
  useDocumentTitle(null);
  const { t, lang } = useLanguage();
  const { theme, setTheme } = useTheme();
  const visitCount = useVisitCount();
  const [searchOpen, setSearchOpen] = useState(false);

  const h = (key) => (H[lang] && H[lang][key]) || H.fr[key];
  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");
  const ThemeIcon = theme === "dark" ? SunMedium : Moon;

  // Défilement fluide vers les sections (#skills, #projects...)
  useEffect(() => {
    const previous = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = previous;
    };
  }, []);
  // Animations au défilement
useEffect(() => {
  const elements = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => {
      element.classList.add("is-visible");
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  elements.forEach((element) => observer.observe(element));

  return () => observer.disconnect();
}, []);

  return (
    <div className="bg-white text-[#0d0e15] dark:bg-[#0d0e15] dark:text-white transition-colors">
      {/* ===== Barre latérale (ordinateur) ===== */}
      <aside className="hidden md:flex fixed inset-y-0 left-0 w-[72px] z-40 flex-col items-center py-5 gap-2 bg-white/90 dark:bg-[#0b0c14]/95 backdrop-blur-xl border-r border-black/5 dark:border-white/10">
        <Link
          to="/"
          className="w-11 h-11 rounded-xl bg-[#191a23] dark:bg-white text-white dark:text-[#191a23] font-serif text-xl flex items-center justify-center mb-4"
        >
          A
        </Link>

        <RailItem to="/" active label={t("nav_home")}>
          <Home size={19} />
        </RailItem>
        <RailItem to="/projects" label={t("nav_projects")}>
          <FolderGit2 size={19} />
        </RailItem>
        <RailItem to="/blog" label={t("nav_blog")}>
          <Newspaper size={19} />
        </RailItem>
        <RailItem onClick={() => setSearchOpen(true)} label={t("search_placeholder")}>
          <Search size={19} />
        </RailItem>

        <div className="flex-1" />

        <RailItem onClick={toggleTheme} label={h("theme")}>
          <ThemeIcon size={19} />
        </RailItem>
        <LanguageMenu placement="right" label={h("language")} />
        <Link to="/about" title={t("nav_about")} className="mt-2">
          <img
            src={profilePhoto}
            alt="Astrel Zalla Ngodi"
            className="w-11 h-11 rounded-full object-cover border-2 border-black/10 dark:border-white/20 hover:border-[#4c3bcf] transition"
          />
        </Link>
      </aside>

      {/* ===== Navigation du bas (téléphone) ===== */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 flex items-center justify-around py-2 bg-white/90 dark:bg-[#0b0c14]/95 backdrop-blur-xl border-t border-black/5 dark:border-white/10">
        <RailItem to="/" active label={t("nav_home")} tooltip={false}>
          <Home size={20} />
        </RailItem>
        <RailItem to="/projects" label={t("nav_projects")} tooltip={false}>
          <FolderGit2 size={20} />
        </RailItem>
        <RailItem to="/blog" label={t("nav_blog")} tooltip={false}>
          <Newspaper size={20} />
        </RailItem>
        <RailItem onClick={() => setSearchOpen(true)} label={t("search_placeholder")} tooltip={false}>
          <Search size={20} />
        </RailItem>
        <Link to="/about" title={t("nav_about")}>
          <img
            src={profilePhoto}
            alt="Astrel Zalla Ngodi"
            className="w-10 h-10 rounded-full object-cover border-2 border-black/10 dark:border-white/20"
          />
        </Link>
      </nav>

      <main className="md:pl-[72px] pb-20 md:pb-0">
        {/* ===== Barre du haut ===== */}
        <header className="sticky top-0 z-30 backdrop-blur-xl bg-white/80 dark:bg-[#0d0e15]/80 border-b border-black/5 dark:border-white/10">
          <div className="max-w-6xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
            <Link to="/" className="font-serif text-lg font-medium">
              Astrel Zalla Ngodi
            </Link>

            <nav className="hidden md:flex items-center gap-1 text-sm">
              <a href="#skills" className="px-4 py-2 rounded-full text-black/60 dark:text-white/60 hover:bg-black/5 dark:hover:bg-white/10 hover:text-black dark:hover:text-white transition">
                {h("nav_skills")}
              </a>
              <a href="#projects" className="px-4 py-2 rounded-full text-black/60 dark:text-white/60 hover:bg-black/5 dark:hover:bg-white/10 hover:text-black dark:hover:text-white transition">
                {t("nav_projects")}
              </a>
              <a href="#journey" className="px-4 py-2 rounded-full text-black/60 dark:text-white/60 hover:bg-black/5 dark:hover:bg-white/10 hover:text-black dark:hover:text-white transition">
                {h("nav_journey")}
              </a>
              <a href="#contact" className="ml-2 px-5 py-2 rounded-full bg-[#0d0e15] text-white dark:bg-white dark:text-[#0d0e15] font-medium hover:scale-105 transition">
                {t("nav_contact")}
              </a>
            </nav>

            <div className="md:hidden flex items-center gap-1">
              <LanguageMenu placement="below" label={h("language")} />
              <RailItem onClick={toggleTheme} label={h("theme")} tooltip={false}>
                <ThemeIcon size={19} />
              </RailItem>
            </div>
          </div>
        </header>

        {/* ===== Hero ===== */}
        <section className="relative overflow-hidden text-white">
          <img src={backgroundImage1} alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-[#0b0c14]/88" />
          <div className="absolute inset-0 bg-gradient-to-br from-[#4c3bcf]/25 via-transparent to-emerald-500/10" />

          <div className="relative max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-24">
            <div className="grid lg:grid-cols-2 gap-14 items-center">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-medium rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 mb-6">
                  <MapPin size={13} />
                  {h("place")} · SupMTI
                </div>
                <h1 className="font-serif font-medium leading-[1.05] text-4xl sm:text-5xl lg:text-6xl">
                  {h("hero_l1")}
                  <br />
                  <span className="bg-gradient-to-r from-[#8b7cf6] to-emerald-300 bg-clip-text text-transparent">
                    {h("hero_l2")}
                  </span>
                </h1>
                <p className="mt-6 max-w-lg text-white/70 text-base leading-relaxed">{h("hero_intro")}</p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#0d0e15] text-sm font-medium hover:scale-105 transition"
                  >
                    {h("cta_projects")}
                    <ArrowRight size={16} />
                  </a>
                  <a
                    href={CV_PATH}
                    download="cv_zalla_astrel.pdf"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/25 text-sm font-medium hover:bg-white/10 transition"
                  >
                    <Download size={16} />
                    {h("cta_cv")}
                  </a>
                </div>

                <div className="mt-10 flex items-center gap-8">
                  <div>
                    <div className="text-3xl font-bold">{PROJECTS.length}+</div>
                    <div className="text-xs text-white/50 mt-0.5">{h("stat_projects")}</div>
                  </div>
                  <div className="w-px h-10 bg-white/15" />
                  <div>
                    <div className="text-3xl font-bold">{SKILLS.length}</div>
                    <div className="text-xs text-white/50 mt-0.5">{h("stat_domains")}</div>
                  </div>
                </div>
              </div>

              {/* Schéma animé du réseau sécurisé */}
              <div className="rounded-[32px] bg-white/[0.07] backdrop-blur-xl border border-white/15 p-5 shadow-2xl">
                <NetworkVisual />
                <p className="text-center text-[11px] tracking-widest text-white/40 mt-2">
                  VLAN · ACL · IDS · SIEM
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ===== Compétences ===== */}
        <section id="skills" className="max-w-6xl mx-auto px-6 md:px-10 py-20 scroll-mt-16">
          <SectionHeading label={h("skills_title")} title={h("skills_sub")} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SKILLS.map((cat) => {
              const Icon = cat.icon;
              return (
                <div
                  key={cat.key}
                  className="rounded-3xl bg-black/[0.03] dark:bg-white/[0.04] border border-black/10 dark:border-white/10 p-6"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#4c3bcf]/10 dark:bg-[#4c3bcf]/20 text-[#4c3bcf] dark:text-[#8b7cf6] flex items-center justify-center mb-4">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-semibold mb-3">{h(cat.key)}</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.items.map((item) => (
                      <span
                        key={item}
                        className="text-xs px-2.5 py-1 rounded-full bg-black/5 dark:bg-white/10 text-black/70 dark:text-white/70"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ===== Projets ===== */}
        <section id="projects" className="max-w-6xl mx-auto px-6 md:px-10 pb-20 scroll-mt-16">
          <SectionHeading label={t("projects_title")} title={t("projects_subtitle")} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROJECTS.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-black/20 dark:border-white/20 text-sm font-medium hover:bg-black/5 dark:hover:bg-white/10 transition"
            >
              {h("view_all")}
              <ArrowRight size={16} />
            </Link>
          </div>
        </section>

        {/* ===== Parcours ===== */}
        <section id="journey" className="max-w-6xl mx-auto px-6 md:px-10 pb-20 scroll-mt-16">
          <SectionHeading label={h("journey_title")} />
          <div className="max-w-2xl space-y-6">
            <TimelineItem title={h("j1_title")} meta={`SupMTI · ${h("j1_date")}`} active />
            <TimelineItem title={h("j2_title")} meta={h("j2_date")} />
          </div>
        </section>

        {/* ===== Contact ===== */}
        <section id="contact" className="max-w-6xl mx-auto px-6 md:px-10 pb-20 scroll-mt-16">
          <div className="relative overflow-hidden rounded-[36px] bg-[#191a23] text-white p-10 md:p-14">
            <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#4c3bcf]/40 blur-3xl" />
            <div className="absolute -bottom-24 -left-16 w-60 h-60 rounded-full bg-emerald-400/15 blur-3xl" />
            <div className="relative max-w-xl">
              <h2 className="font-serif text-3xl md:text-4xl font-medium mb-3">{h("cta_title")}</h2>
              <p className="text-white/65 mb-8">{h("cta_text")}</p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${EMAIL}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#0d0e15] text-sm font-medium hover:scale-105 transition"
                >
                  <Mail size={16} />
                  {h("cta_write")}
                </a>
                <Link
                  to="/contact"
                  className="px-6 py-3 rounded-full border border-white/25 text-sm font-medium hover:bg-white/10 transition"
                >
                  {t("nav_contact")}
                </Link>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-full border border-white/25 flex items-center justify-center hover:bg-white/10 transition"
                  title="LinkedIn"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-full border border-white/25 flex items-center justify-center hover:bg-white/10 transition"
                  title="GitHub"
                >
                  <Github size={18} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ===== Pied de page ===== */}
        <footer className="max-w-6xl mx-auto px-6 md:px-10 pb-10 flex flex-wrap items-center justify-between gap-3 text-xs text-black/40 dark:text-white/40">
          <span>© {new Date().getFullYear()} Astrel Zalla Ngodi</span>
          {visitCount && (
            <span>
              {visitCount.total} {h("footer_visits")}
            </span>
          )}
        </footer>
      </main>

      {searchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} />}
    </div>
  );
}

/* ---------- Schéma animé : pare-feu au centre, paquets qui circulent ---------- */

function NetworkVisual() {
  const nodes = [
    { id: "wan", x: 200, y: 34, r: 16, label: "WAN" },
    { id: "fw", x: 200, y: 150, r: 28, label: "FW", main: true },
    { id: "sw1", x: 66, y: 100, r: 18, label: "SW" },
    { id: "sw2", x: 334, y: 100, r: 18, label: "SW" },
    { id: "srv", x: 66, y: 235, r: 18, label: "SRV" },
    { id: "ids", x: 334, y: 235, r: 18, label: "IDS" },
    { id: "siem", x: 200, y: 270, r: 18, label: "SIEM" },
  ];
  const links = [
    ["wan", "fw"],
    ["fw", "sw1"],
    ["fw", "sw2"],
    ["sw1", "srv"],
    ["sw2", "ids"],
    ["fw", "siem"],
  ];
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

  return (
    <svg viewBox="0 0 400 304" className="w-full h-auto" role="img" aria-label="Network diagram">
      {links.map(([a, b], i) => {
        const from = byId[a];
        const to = byId[b];
        return (
          <g key={`${a}-${b}`}>
            <line
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke="#8b7cf6"
              strokeOpacity="0.45"
              strokeWidth="1.5"
              strokeDasharray="4 6"
            >
              <animate attributeName="stroke-dashoffset" from="0" to="-20" dur="1.6s" repeatCount="indefinite" />
            </line>
            <circle r="3.5" fill="#34d399">
              <animateMotion
                dur="2.6s"
                begin={`${i * 0.45}s`}
                repeatCount="indefinite"
                path={`M${from.x} ${from.y} L${to.x} ${to.y}`}
              />
            </circle>
          </g>
        );
      })}

      {nodes.map((n) => (
        <g key={n.id}>
          {n.main && (
            <circle cx={n.x} cy={n.y} r={n.r + 8} fill="none" stroke="#34d399" strokeOpacity="0.5">
              <animate attributeName="r" values={`${n.r + 4};${n.r + 14};${n.r + 4}`} dur="2.4s" repeatCount="indefinite" />
              <animate attributeName="stroke-opacity" values="0.6;0;0.6" dur="2.4s" repeatCount="indefinite" />
            </circle>
          )}
          <circle
            cx={n.x}
            cy={n.y}
            r={n.r}
            fill="#12131c"
            stroke={n.main ? "#34d399" : "#8b7cf6"}
            strokeWidth="2"
          />
          <text
            x={n.x}
            y={n.y + 4}
            textAnchor="middle"
            fontSize={n.main ? 12 : 9}
            fontWeight="600"
            fill="#ffffff"
          >
            {n.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

/* ---------- Barre latérale : éléments ---------- */

const railButtonClass = (active) =>
  `group relative w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition ${
    active
      ? "bg-[#4c3bcf] text-white shadow-lg shadow-[#4c3bcf]/30"
      : "text-black/55 dark:text-white/60 hover:bg-black/5 dark:hover:bg-white/10 hover:text-black dark:hover:text-white"
  }`;

function Tooltip({ label }) {
  return (
    <span className="pointer-events-none absolute left-full ml-3 px-2.5 py-1 rounded-lg bg-[#191a23] text-white text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition shadow-lg z-50">
      {label}
    </span>
  );
}

function RailItem({ to, onClick, label, active, tooltip = true, children }) {
  const content = (
    <>
      {children}
      {tooltip && <Tooltip label={label} />}
    </>
  );
  if (to) {
    return (
      <Link to={to} aria-label={label} className={railButtonClass(active)}>
        {content}
      </Link>
    );
  }
  return (
    <button onClick={onClick} aria-label={label} className={railButtonClass(active)}>
      {content}
    </button>
  );
}

function LanguageMenu({ placement, label }) {
  const { lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const position = placement === "right" ? "left-full ml-3 bottom-0" : "right-0 top-full mt-2";

  return (
    <div className="relative">
      <button onClick={() => setOpen((v) => !v)} aria-label={label} className={railButtonClass(false)}>
        <Globe size={19} />
        {placement === "right" && !open && <Tooltip label={label} />}
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className={`absolute ${position} w-40 bg-white text-[#191a23] rounded-2xl shadow-2xl p-1.5 z-50`}>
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

/* ---------- Composants de la page ---------- */

function SectionHeading({ label, title }) {
  return (
    <div className="mb-10">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4c3bcf] dark:text-[#8b7cf6] mb-3">
        {label}
      </p>
      {title && (
        <h2 className="font-serif text-2xl md:text-3xl font-medium max-w-2xl leading-snug">{title}</h2>
      )}
    </div>
  );
}

function TimelineItem({ title, meta, active }) {
  return (
    <div className="flex gap-4">
      <div className="flex flex-col items-center">
        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
            active
              ? "bg-[#4c3bcf] text-white"
              : "bg-black/5 dark:bg-white/10 text-black/50 dark:text-white/50"
          }`}
        >
          <GraduationCap size={18} />
        </div>
        <div className="flex-1 w-px bg-black/10 dark:bg-white/10 mt-2" />
      </div>
      <div className="pb-6">
        <h3 className="font-semibold">{title}</h3>
        <p className="text-sm text-black/50 dark:text-white/50 mt-1">{meta}</p>
      </div>
    </div>
  );
}

function ProjectCard({ project }) {
  const { t, lang } = useLanguage();
  return (
    <div className="group rounded-3xl bg-black/[0.03] dark:bg-white/[0.04] border border-black/10 dark:border-white/10 overflow-hidden hover:border-black/20 dark:hover:border-white/25 hover:-translate-y-1 transition flex flex-col">
      <Link
        to={`/projects/${project.slug}`}
        className="block aspect-[16/10] bg-black/5 dark:bg-white/5 overflow-hidden"
      >
        {project.image ? (
          <img
            src={project.image}
            alt={tp(project.title, lang)}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-black/25 dark:text-white/25">
            <ImageOff size={22} />
            <span className="text-[11px]">{t("project_screenshot_soon")}</span>
          </div>
        )}
      </Link>
      <div className="p-5 flex flex-col flex-1">
        <span className="inline-block w-fit text-[11px] font-medium tracking-wide uppercase text-[#4c3bcf] dark:text-[#8b7cf6] bg-[#4c3bcf]/10 dark:bg-[#4c3bcf]/15 px-2.5 py-1 rounded-full mb-3">
          {tp(project.tag, lang)}
        </span>
        <Link to={`/projects/${project.slug}`} className="text-lg font-semibold mb-2 hover:underline">
          {tp(project.title, lang)}
        </Link>
        <p className="text-sm text-black/55 dark:text-white/55 leading-relaxed flex-1">
          {tp(project.summary, lang)}
        </p>
        <div className="flex items-center justify-between mt-5 pt-4 border-t border-black/10 dark:border-white/10">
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
              className="w-8 h-8 rounded-full bg-black/5 dark:bg-white/10 flex items-center justify-center hover:bg-[#0d0e15] hover:text-white dark:hover:bg-white dark:hover:text-[#0d0e15] transition"
            >
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Recherche ---------- */

function SearchOverlay({ onClose }) {
  const { t, lang } = useLanguage();
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PROJECTS;
    return PROJECTS.filter(
      (p) =>
        tp(p.title, lang).toLowerCase().includes(q) ||
        p.stack.toLowerCase().includes(q) ||
        tp(p.tag, lang).toLowerCase().includes(q) ||
        tp(p.summary, lang).toLowerCase().includes(q)
    );
  }, [query, lang]);

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-start justify-center pt-24 px-4"
      onClick={onClose}
    >
      <div
        className="bg-white text-[#191a23] rounded-[24px] w-full max-w-lg overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-black/10">
          <Search size={18} className="text-[#191a23]/50 flex-shrink-0" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("search_placeholder")}
            className="flex-1 outline-none text-sm placeholder:text-[#191a23]/40"
          />
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-black/5 hover:bg-black/10 flex items-center justify-center transition flex-shrink-0"
            aria-label="Close"
          >
            <X size={14} />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {results.length === 0 && (
            <p className="text-sm text-[#5a5e6b] text-center py-8">{t("search_no_results", { query })}</p>
          )}
          {results.map((project) => (
            <Link
              key={project.slug}
              to={`/projects/${project.slug}`}
              onClick={onClose}
              className="flex items-center justify-between gap-3 p-3.5 rounded-2xl hover:bg-black/[0.04] transition"
            >
              <div>
                <div className="text-sm font-semibold">{tp(project.title, lang)}</div>
                <div className="text-xs text-[#5a5e6b] mt-0.5">
                  {tp(project.tag, lang)} · {project.stack}
                </div>
              </div>
              <ArrowUpRight size={15} className="text-[#191a23]/40 flex-shrink-0" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
