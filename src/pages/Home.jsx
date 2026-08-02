import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import backgroundImage from "../images/image.png";
import {
  Home,
  Search,
  FolderGit2,
  Newspaper,
  Bell,
  Github,
  Linkedin,
  Moon,
  SunMedium,
  MapPin,
  Code,
  Zap,
  ChevronDown,
  ArrowUpRight,
  Ruler,
  Briefcase,
  LayoutGrid,
  X,
  CheckCircle2,
  Menu, // ← ajout
} from "lucide-react";
import { PROJECTS, tp } from "../data/projects";
import { useTheme } from "../context/ThemeContext.jsx";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { useLanguage } from "../context/LanguageContext.jsx";
import LanguageSwitcher from "../components/LanguageSwitcher.jsx";
import { useVisitCount } from "../hooks/useVisitCount.js";

const AVATAR_IMAGE = "https://i.pravatar.cc/150?img=47";
const AVATAR_2 = "https://i.pravatar.cc/150?img=12";
const AVATAR_3 = "https://i.pravatar.cc/150?img=32";

const GITHUB_URL = "https://github.com/Astrelo";
const LINKEDIN_URL = "https://www.linkedin.com/in/astrel-du-chemin-zalla-ngodi-4b44a727a/";

const glass = "bg-white/15 backdrop-blur-2xl border border-white/30";
const glassWhite = "bg-white/80 backdrop-blur-2xl border border-white/60";

const featured = PROJECTS.find((p) => p.slug === "stockflow");

const RECENT_UPDATES = [
  { title: "Nouveau projet ajouté", detail: "Application Consulaire RCA (Laravel 12)" },
  { title: "Mise à jour", detail: "SIEM Intelligent — rapport et présentation finalisés" },
  { title: "Nouveau projet ajouté", detail: "ACL sur Réseau VLAN Multi-services (PFE)" },
];

export default function HomePage() {
  useDocumentTitle(null); // page d'accueil : garde juste "Astrel Zalla Ngodi"
  const [searchOpen, setSearchOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false); // ← état
  const { theme, setTheme } = useTheme();
  const { t } = useLanguage();
  const visitCount = useVisitCount();

  return (
    <div className="relative w-full">
      {/* ===== BANNIÈRE PLEIN ÉCRAN ===== */}
      <div className="relative w-full h-screen min-h-[640px] overflow-hidden">
        <img
          src={backgroundImage}
          alt="Fond portfolio"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/35 via-slate-900/5 to-slate-950/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/45 via-slate-900/15 to-transparent" />

        {/* Sidebar (masquée sur mobile) */}
        <div
          className={`hidden md:flex absolute top-6 bottom-6 left-4 lg:left-6 w-14 lg:w-16 flex-col items-center py-5 gap-1.5 rounded-full z-30 ${glass}`}
        >
          <SideLink to="/" active title="Accueil">
            <Home size={18} />
          </SideLink>
          <SideIcon title="Rechercher un projet" onClick={() => setSearchOpen(true)}>
            <Search size={18} />
          </SideIcon>
          <SideLink to="/projects" title="Voir tous les projets">
            <FolderGit2 size={18} />
          </SideLink>
          <SideLink to="/blog" title={t("nav_blog")}>
            <Newspaper size={18} />
          </SideLink>

          <div className="relative">
            <SideIcon title="Notifications" onClick={() => setNotifOpen((v) => !v)}>
              <Bell size={18} />
            </SideIcon>
            {notifOpen && (
              <NotificationsPanel onClose={() => setNotifOpen(false)} />
            )}
          </div>

          <Link to="/about" title={t("nav_about")}>
            <img
              src={AVATAR_IMAGE}
              alt="Photo de profil"
              className="w-9 h-9 rounded-full object-cover my-2 border-2 border-white/70 hover:border-white transition"
            />
          </Link>

          <div className="flex-1" />

          <LanguageSwitcher variant="dark" />

          <SideExternal href={GITHUB_URL} title="GitHub">
            <Github size={18} />
          </SideExternal>
          <SideExternal href={LINKEDIN_URL} title="LinkedIn" active>
            <Linkedin size={18} />
          </SideExternal>

          <div className="w-6 h-px bg-white/25 my-1" />

          <SideIcon title="Mode sombre" active={theme === "dark"} onClick={() => setTheme("dark")}>
            <Moon size={16} />
          </SideIcon>
          <SideIcon title="Mode clair" active={theme === "light"} onClick={() => setTheme("light")}>
            <SunMedium size={16} />
          </SideIcon>
        </div>

        {/* Barre supérieure */}
        <div className="absolute top-6 left-4 right-4 md:left-24 lg:left-28 md:right-6 flex items-center gap-3">
          <Link
            to="/projects"
            className="h-12 lg:h-[52px] px-6 lg:px-7 rounded-full bg-[#191a23] text-white font-medium text-sm whitespace-nowrap flex-shrink-0 flex items-center justify-center hover:scale-105 transition"
          >
            {t("nav_projects")}
          </Link>

          <div
            className={`hidden lg:flex items-center h-14 rounded-full flex-1 px-2 ${glass}`}
          >
            <FilterField icon={<MapPin size={15} />} label={t("filter_location")} value="Rabat, Maroc" />
            <Divider />
            <FilterField icon={<Code size={15} />} label={t("filter_stack")} value="React · Laravel" />
            <Divider />
            <FilterField icon={<Zap size={15} />} label={t("filter_passion")} value={t("filter_passion_value")} last />
          </div>

          <Link
            to="/contact"
            className="hidden sm:flex items-center justify-center h-12 lg:h-[52px] px-6 lg:px-7 rounded-full bg-white/90 text-[#191a23] font-medium text-sm whitespace-nowrap flex-shrink-0 hover:scale-105 transition"
          >
            {t("nav_contact")}
          </Link>

          {/* Bouton menu hamburger pour mobile */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm text-white flex items-center justify-center hover:bg-white/30 transition"
            aria-label="Ouvrir le menu"
          >
            <Menu size={24} />
          </button>
        </div>

        {/* Titre & accroche */}
        <div className="absolute top-28 md:top-36 lg:top-40 left-4 md:left-24 lg:left-28 right-4 lg:right-[420px]">
          <h1 className="font-serif font-medium text-white leading-[1.05] text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
            {t("hero_title_line1")}
            <br />
            {t("hero_title_line2")}
          </h1>
          <p className="mt-5 max-w-sm text-white/75 text-sm leading-relaxed">
            {t("hero_intro")}
          </p>
        </div>

        {/* Carte projet (droite) — desktop uniquement */}
        <div className="hidden lg:block absolute top-[34%] right-6 xl:right-10 z-10">
          <StockFlowFeatureCard project={featured} />
        </div>

        {/* Carte à propos (gauche) — desktop uniquement */}
        <div
          className={`hidden lg:block absolute left-28 bottom-6 w-[320px] rounded-[28px] p-6 z-10 ${glassWhite}`}
        >
          <StatsCardContent />
        </div>

        {/* Compteur de visites réel (backend) — n'affiche rien tant que
            l'API n'a pas répondu, pour éviter un chiffre à 0 trompeur */}
        {visitCount && (
          <div
            className={`hidden lg:flex absolute right-10 bottom-6 items-center gap-1.5 rounded-full px-3.5 py-2 ${glassWhite}`}
          >
            <span className="text-xs font-semibold text-[#191a23]">{visitCount.total}</span>
            <span className="text-xs text-[#5a5e6b]">visites</span>
          </div>
        )}
      </div>

      {/* ===== VERSION MOBILE / TABLETTE : cartes empilées en flux normal ===== */}
      <div className="lg:hidden bg-[#12131c] px-5 sm:px-8 py-10 space-y-6">
        <Link to={`/projects/${featured.slug}`} className={`block rounded-[26px] p-5 ${glassWhite}`}>
          <FeatureCardContent project={featured} />
        </Link>
        <div className={`rounded-[28px] p-6 ${glassWhite}`}>
          <StatsCardContent />
        </div>
        {/* Recherche accessible aussi sur mobile */}
        <button
          onClick={() => setSearchOpen(true)}
          className={`w-full flex items-center gap-2 rounded-full px-5 py-3 text-sm text-[#191a23] ${glassWhite}`}
        >
          <Search size={16} />
          {t("search_placeholder")}
        </button>
        <div className="flex justify-center">
          <LanguageSwitcher variant="light" />
        </div>
      </div>

      {/* ===== RECHERCHE ===== */}
      {searchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} />}

      {/* ===== MENU MOBILE ===== */}
      {mobileMenuOpen && (
        <MobileMenu
          onClose={() => setMobileMenuOpen(false)}
          onSearch={() => {
            setMobileMenuOpen(false);
            setSearchOpen(true);
          }}
        />
      )}
    </div>
  );
}

/* ---------- Notifications ---------- */

function NotificationsPanel({ onClose }) {
  return (
    <div
      className="absolute left-full ml-3 top-0 w-72 bg-white rounded-2xl shadow-2xl p-2 z-50"
      onMouseLeave={onClose}
    >
      <div className="flex items-center justify-between px-3 py-2">
        <span className="text-xs font-semibold text-[#191a23] uppercase tracking-wide">
          Dernières mises à jour
        </span>
        <button onClick={onClose} className="text-[#191a23]/40 hover:text-[#191a23]">
          <X size={14} />
        </button>
      </div>
      {RECENT_UPDATES.map((n, i) => (
        <div key={i} className="px-3 py-2.5 rounded-xl hover:bg-black/[0.04] transition">
          <div className="text-xs font-semibold text-[#191a23]">{n.title}</div>
          <div className="text-xs text-[#5a5e6b] mt-0.5">{n.detail}</div>
        </div>
      ))}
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
        className="bg-white rounded-[24px] w-full max-w-lg overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-black/10">
          <Search size={18} className="text-[#191a23]/50 flex-shrink-0" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("search_placeholder")}
            className="flex-1 outline-none text-sm text-[#191a23] placeholder:text-[#191a23]/40"
          />
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-black/5 hover:bg-black/10 flex items-center justify-center transition flex-shrink-0"
            aria-label="Fermer la recherche"
          >
            <X size={14} className="text-[#191a23]" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {results.length === 0 && (
            <p className="text-sm text-[#5a5e6b] text-center py-8">
              {t("search_no_results", { query })}
            </p>
          )}
          {results.map((project) => (
            <Link
              key={project.slug}
              to={`/projects/${project.slug}`}
              onClick={onClose}
              className="flex items-center justify-between gap-3 p-3.5 rounded-2xl hover:bg-black/[0.04] transition"
            >
              <div>
                <div className="text-sm font-semibold text-[#191a23]">{tp(project.title, lang)}</div>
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

/* ---------- Carte StockFlow (glassmorphism avec découpe de coin, sans logo) ---------- */

// Le clip-path est la seule propriété qui reste en style inline : Tailwind
// n'a pas d'utilitaire pour un découpage de forme personnalisé en SVG path.
const CARD_NOTCH_CLIP_PATH =
  "path('M 65 0 L 330 0 C 365 0, 395 30, 395 65 L 395 355 C 395 390, 365 420, 330 420 L 195 420 C 175 420, 155 385, 145 355 C 130 305, 90 265, 40 252 C 10 245, 0 225, 0 205 L 0 65 C 0 30, 30 0, 65 0 Z')";

function StockFlowFeatureCard({ project }) {
  const { lang } = useLanguage();
  return (
    <Link
      to={`/projects/${project.slug}`}
      className="group block w-[395px] h-[420px] relative"
    >
      <div
        className="absolute inset-0 bg-white/50 backdrop-blur-2xl backdrop-saturate-150 border border-white/50 shadow-[0_30px_60px_rgba(0,0,0,0.15)] pt-10 pr-9 pb-9 pl-10 text-[#171520] group-hover:-translate-y-1 transition"
        style={{ clipPath: CARD_NOTCH_CLIP_PATH }}
      >
        {/* Bouton flèche */}
        <div className="absolute top-9 right-9 w-11 h-11 rounded-full bg-[#171520] text-white flex items-center justify-center">
          <ArrowUpRight size={18} />
        </div>

        {/* Titre + tag */}
        <h3 className="text-[22px] font-bold mb-1.5 tracking-tight">{tp(project.title, lang)}</h3>
        <div className="flex items-start gap-1.5 text-[#4b4656] text-[13.5px] font-medium mb-7">
          <LayoutGrid size={15} className="mt-0.5 flex-shrink-0" />
          <span>{project.stack}</span>
        </div>

        {/* Description */}
        <p className="text-[13.5px] leading-[1.55] text-[#3d3847] mb-6 max-w-[95%]">
          {tp(project.summary, lang)}
        </p>

        {/* Points clés, alignés à droite de la zone découpée */}
        <div className="space-y-2.5 pl-[100px] pt-4 border-t border-black/10">
          {tp(project.highlights, lang).map((h) => (
            <div key={h} className="flex items-center gap-2 text-[13.5px] font-medium text-[#24212c]">
              <CheckCircle2 size={16} className="text-[#4c3bcf] flex-shrink-0" />
              <span>{h}</span>
            </div>
          ))}
        </div>
      </div>
    </Link>
  );
}

/* ---------- Contenu des cartes (utilisé pour la version mobile) ---------- */

function FeatureCardContent({ project }) {
  const { lang } = useLanguage();
  return (
    <>
      <div className="flex items-start justify-between">
        <div>
          <h3 className="m-0 text-[17px] font-semibold text-[#191a23]">{tp(project.title, lang)}</h3>
          <div className="flex items-center gap-1 mt-1.5 text-[#6b6f7d] text-xs">
            <MapPin size={13} />
            <span>{project.stack}</span>
          </div>
        </div>
        <div className="w-8 h-8 rounded-full bg-[#191a23] text-white flex items-center justify-center flex-shrink-0">
          <ArrowUpRight size={16} />
        </div>
      </div>

      <p className="text-[12.5px] text-[#5a5e6b] leading-relaxed my-3">{tp(project.summary, lang)}</p>

      <div className="flex items-center gap-3 border-t border-black/10 pt-3 text-[11.5px] text-[#3d3f49] flex-wrap">
        {tp(project.highlights, lang).map((h) => (
          <span key={h} className="flex items-center gap-1">
            <LayoutGrid size={13} /> {h}
          </span>
        ))}
      </div>
    </>
  );
}

function StatsCardContent() {
  const { t } = useLanguage();
  return (
    <>
      <h3 className="m-0 text-[17px] font-semibold text-[#191a23]">
        {t("stats_title")}
      </h3>
      <p className="text-[12.5px] text-[#5a5e6b] leading-relaxed my-2 mb-4">
        {t("stats_text")}
      </p>

      <div className="flex items-center justify-between">
        <div className="flex items-baseline gap-1.5">
          <span className="text-[30px] font-bold text-[#191a23]">{PROJECTS.length}+</span>
          <span className="text-xs text-[#5a5e6b]">{t("stats_count_label")}</span>
        </div>

        <div className="flex items-center">
          <div className="flex mr-2.5">
            {[AVATAR_IMAGE, AVATAR_2, AVATAR_3].map((src, i) => (
              <img
                key={src}
                src={src}
                alt=""
                className="w-[30px] h-[30px] rounded-full object-cover border-2 border-white"
                style={{ marginLeft: i === 0 ? 0 : -10 }}
              />
            ))}
          </div>
          <Link
            to="/projects"
            className="w-9 h-9 rounded-full bg-[#191a23] text-white flex items-center justify-center flex-shrink-0 hover:scale-105 transition"
          >
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </>
  );
}

/* ---------- Menu mobile (sidebar en overlay) ---------- */
function MobileMenu({ onClose, onSearch }) {
  const { theme, setTheme } = useTheme();
  const { t } = useLanguage();

  return (
    <>
      {/* Overlay opaque */}
      <div
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm md:hidden"
        onClick={onClose}
      />
      {/* Panneau latéral */}
      <div className="fixed top-0 left-0 bottom-0 z-50 w-64 bg-white/90 backdrop-blur-xl border-r border-white/20 shadow-2xl md:hidden flex flex-col p-5 animate-slide-in-left">
        <div className="flex items-center justify-between mb-6">
          <span className="text-sm font-bold text-[#191a23]">Menu</span>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-black/5 hover:bg-black/10 flex items-center justify-center transition"
          >
            <X size={18} className="text-[#191a23]" />
          </button>
        </div>

        <nav className="flex-1 space-y-1">
          <MobileLink to="/" onClick={onClose} icon={<Home size={18} />}>
            Accueil
          </MobileLink>
          <MobileLink as="button" onClick={onSearch} icon={<Search size={18} />}>
            Rechercher
          </MobileLink>
          <MobileLink to="/projects" onClick={onClose} icon={<FolderGit2 size={18} />}>
            Projets
          </MobileLink>
          <MobileLink to="/blog" onClick={onClose} icon={<Newspaper size={18} />}>
            {t("nav_blog")}
          </MobileLink>
          <MobileLink to="/about" onClick={onClose} icon={<img src={AVATAR_IMAGE} alt="Profil" className="w-5 h-5 rounded-full object-cover" />}>
            {t("nav_about")}
          </MobileLink>
          <MobileLink to="/contact" onClick={onClose} icon={<Briefcase size={18} />}>
            {t("nav_contact")}
          </MobileLink>
        </nav>

        <hr className="border-black/10 my-4" />

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-[#191a23]">Thème</span>
            <div className="flex gap-1.5">
              <button
                onClick={() => setTheme("dark")}
                className={`w-8 h-8 rounded-full flex items-center justify-center transition ${
                  theme === "dark" ? "bg-[#191a23] text-white" : "bg-black/5 text-[#191a23]"
                }`}
              >
                <Moon size={16} />
              </button>
              <button
                onClick={() => setTheme("light")}
                className={`w-8 h-8 rounded-full flex items-center justify-center transition ${
                  theme === "light" ? "bg-[#191a23] text-white" : "bg-black/5 text-[#191a23]"
                }`}
              >
                <SunMedium size={16} />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-[#191a23]">Langue</span>
            <LanguageSwitcher variant="light" />
          </div>

          <div className="flex items-center gap-3 pt-2">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-black/5 hover:bg-black/10 flex items-center justify-center transition"
            >
              <Github size={18} className="text-[#191a23]" />
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-black/5 hover:bg-black/10 flex items-center justify-center transition"
            >
              <Linkedin size={18} className="text-[#191a23]" />
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slide-in-left {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }
        .animate-slide-in-left {
          animation: slide-in-left 0.25s ease-out;
        }
      `}</style>
    </>
  );
}

// Composant lien pour le menu mobile
function MobileLink({ to, onClick, icon, children, as = "link" }) {
  const content = (
    <>
      <span className="w-6 flex items-center justify-center text-[#5a5e6b]">{icon}</span>
      <span className="text-sm font-medium text-[#191a23]">{children}</span>
    </>
  );

  if (as === "button") {
    return (
      <button
        onClick={onClick}
        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-black/5 transition"
      >
        {content}
      </button>
    );
  }

  return (
    <Link
      to={to}
      onClick={onClick}
      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-black/5 transition"
    >
      {content}
    </Link>
  );
}

/* ---------- Petits composants ---------- */

function SideIcon({ children, active, subtle, onClick, title }) {
  return (
    <button
      onClick={onClick}
      title={title}
      className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition hover:bg-white/20 ${
        active ? "bg-white text-[#191a23] hover:bg-white" : "text-white/85"
      }`}
    >
      {children}
    </button>
  );
}

function SideLink({ children, active, to, title }) {
  return (
    <Link
      to={to}
      title={title}
      className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition hover:bg-white/20 ${
        active ? "bg-white text-[#191a23] hover:bg-white" : "text-white/85"
      }`}
    >
      {children}
    </Link>
  );
}

function SideExternal({ children, active, href, title }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      title={title}
      className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition hover:bg-white/20 ${
        active ? "bg-white text-[#191a23] hover:bg-white" : "text-white/85"
      }`}
    >
      {children}
    </a>
  );
}

function FilterField({ icon, label, value, last }) {
  return (
    <div
      className={`flex items-center gap-2.5 px-5 flex-1 min-w-0 ${
        last ? "justify-between" : "justify-start"
      }`}
    >
      <span className="text-white/75">{icon}</span>
      <div className="leading-tight">
        <div className="text-[10.5px] text-white/70">{label}</div>
        <div className="text-[13px] font-semibold text-white whitespace-nowrap">
          {value}
        </div>
      </div>
      <ChevronDown size={14} className="text-white/70 ml-auto" />
    </div>
  );
}

function Divider() {
  return <div className="w-px h-6.5 bg-white/30" />;
}