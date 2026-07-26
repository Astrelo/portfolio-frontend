import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Home,
  Search,
  FolderGit2,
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
  Heart,
  MessageCircle,
  Ruler,
  Briefcase,
  LayoutGrid,
  X,
} from "lucide-react";
import { PROJECTS } from "../data/projects";
import { useTheme } from "../context/ThemeContext.jsx";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";

const BACKGROUND_IMAGE =
  "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=1600&auto=format&fit=crop";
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
  const { theme, setTheme } = useTheme();

  return (
    <div className="relative w-full">
      {/* ===== BANNIÈRE PLEIN ÉCRAN ===== */}
      <div className="relative w-full h-screen min-h-[640px] overflow-hidden">
        <img
          src={BACKGROUND_IMAGE}
          alt="Fond portfolio"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/35 via-slate-900/5 to-slate-950/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/45 via-slate-900/15 to-transparent" />

        {/* Sidebar (masquée sur mobile) */}
        <div
          className={`hidden md:flex absolute top-6 bottom-6 left-4 lg:left-6 w-14 lg:w-16 flex-col items-center py-5 gap-1.5 rounded-full ${glass}`}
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

          <div className="relative">
            <SideIcon title="Notifications" onClick={() => setNotifOpen((v) => !v)}>
              <Bell size={18} />
            </SideIcon>
            {notifOpen && (
              <NotificationsPanel onClose={() => setNotifOpen(false)} />
            )}
          </div>

          <Link to="/contact" title="Me contacter">
            <img
              src={AVATAR_IMAGE}
              alt="Photo de profil"
              className="w-9 h-9 rounded-full object-cover my-2 border-2 border-white/70 hover:border-white transition"
            />
          </Link>

          <div className="flex-1" />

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
            Projets
          </Link>

          <div
            className={`hidden lg:flex items-center h-14 rounded-full flex-1 px-2 ${glass}`}
          >
            <FilterField icon={<MapPin size={15} />} label="Basé à" value="Rabat, Maroc" />
            <Divider />
            <FilterField icon={<Code size={15} />} label="Stack" value="React · Laravel" />
            <Divider />
            <FilterField icon={<Zap size={15} />} label="Passion" value="Cybersécurité & IA" last />
          </div>

          <Link
            to="/contact"
            className="hidden sm:flex items-center justify-center h-12 lg:h-[52px] px-6 lg:px-7 rounded-full bg-white/90 text-[#191a23] font-medium text-sm whitespace-nowrap flex-shrink-0 hover:scale-105 transition"
          >
            Contact
          </Link>
        </div>

        {/* Titre & accroche */}
        <div className="absolute top-28 md:top-36 lg:top-40 left-4 md:left-24 lg:left-28 right-4 lg:right-[420px]">
          <h1 className="font-serif font-medium text-white leading-[1.05] text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
            Une Nouvelle
            <br />
            Façon De Créer
          </h1>
          <p className="mt-5 max-w-sm text-white/75 text-sm leading-relaxed">
            Développeur full-stack avec une solide expertise en interfaces
            modernes et architectures performantes. J'accompagne les projets
            de leur conception à leur mise en production.
          </p>
        </div>

        {/* Carte projet (droite) — desktop uniquement */}
        <Link
          to={`/projects/${featured.slug}`}
          className={`hidden lg:block absolute top-[26%] right-6 xl:right-10 w-[300px] rounded-[26px] p-5 hover:-translate-y-1 transition ${glassWhite}`}
        >
          <FeatureCardContent project={featured} />
        </Link>

        {/* Carte à propos (gauche) — desktop uniquement */}
        <div
          className={`hidden lg:block absolute left-28 bottom-6 w-[320px] rounded-[28px] p-6 ${glassWhite}`}
        >
          <StatsCardContent />
        </div>

        {/* Boutons flottants (bas droite) — desktop uniquement */}
        <div className="hidden lg:flex absolute right-10 bottom-6 items-end gap-2.5">
          <div className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 mb-11 ${glassWhite}`}>
            <Heart size={14} className="text-[#191a23]" />
            <span className="text-xs font-semibold text-[#191a23]">1.2K</span>
          </div>
          <div className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 mb-24 -ml-36 ${glassWhite}`}>
            <MessageCircle size={14} className="text-[#191a23]" />
            <span className="text-xs font-semibold text-[#191a23]">87</span>
          </div>
          <Link
            to="/contact"
            title="Me contacter"
            className="w-16 h-16 rounded-full bg-[#4c3bcf] text-white font-bold text-xl flex items-center justify-center border-4 border-white/85 hover:scale-105 transition"
          >
            S
          </Link>
        </div>
      </div>

      {/* ===== VERSION MOBILE / TABLETTE : cartes empilées en flux normal ===== */}
      <div className="lg:hidden bg-[#12131c] px-5 sm:px-8 py-10 space-y-6">
        <Link to={`/projects/${featured.slug}`} className={`block rounded-[26px] p-5 ${glassWhite}`}>
          <FeatureCardContent project={featured} />
        </Link>
        <div className={`rounded-[28px] p-6 ${glassWhite}`}>
          <StatsCardContent />
        </div>
        <div className="flex items-center justify-center gap-4">
          <div className={`flex items-center gap-1.5 rounded-full px-4 py-2 ${glassWhite}`}>
            <Heart size={14} className="text-[#191a23]" />
            <span className="text-xs font-semibold text-[#191a23]">1.2K</span>
          </div>
          <div className={`flex items-center gap-1.5 rounded-full px-4 py-2 ${glassWhite}`}>
            <MessageCircle size={14} className="text-[#191a23]" />
            <span className="text-xs font-semibold text-[#191a23]">87</span>
          </div>
          <Link
            to="/contact"
            className="w-14 h-14 rounded-full bg-[#4c3bcf] text-white font-bold text-lg flex items-center justify-center border-4 border-white/85"
          >
            S
          </Link>
        </div>
        {/* Recherche accessible aussi sur mobile */}
        <button
          onClick={() => setSearchOpen(true)}
          className={`w-full flex items-center gap-2 rounded-full px-5 py-3 text-sm text-[#191a23] ${glassWhite}`}
        >
          <Search size={16} />
          Rechercher un projet...
        </button>
      </div>

      {/* ===== RECHERCHE ===== */}
      {searchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} />}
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
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PROJECTS;
    return PROJECTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.stack.toLowerCase().includes(q) ||
        p.tag.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q)
    );
  }, [query]);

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
            placeholder="Rechercher par titre, stack ou domaine..."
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
              Aucun projet ne correspond à "{query}".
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
                <div className="text-sm font-semibold text-[#191a23]">{project.title}</div>
                <div className="text-xs text-[#5a5e6b] mt-0.5">
                  {project.tag} · {project.stack}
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

/* ---------- Contenu des cartes ---------- */

function FeatureCardContent({ project }) {
  return (
    <>
      <div className="flex items-start justify-between">
        <div>
          <h3 className="m-0 text-[17px] font-semibold text-[#191a23]">{project.title}</h3>
          <div className="flex items-center gap-1 mt-1.5 text-[#6b6f7d] text-xs">
            <MapPin size={13} />
            <span>{project.stack}</span>
          </div>
        </div>
        <div className="w-8 h-8 rounded-full bg-[#191a23] text-white flex items-center justify-center flex-shrink-0">
          <ArrowUpRight size={16} />
        </div>
      </div>

      <p className="text-[12.5px] text-[#5a5e6b] leading-relaxed my-3">{project.summary}</p>

      <div className="flex items-center gap-3 border-t border-black/10 pt-3 text-[11.5px] text-[#3d3f49] flex-wrap">
        {project.highlights.map((h) => (
          <span key={h} className="flex items-center gap-1">
            <LayoutGrid size={13} /> {h}
          </span>
        ))}
      </div>
    </>
  );
}

function StatsCardContent() {
  return (
    <>
      <h3 className="m-0 text-[17px] font-semibold text-[#191a23]">
        Pourquoi collaborer avec moi ?
      </h3>
      <p className="text-[12.5px] text-[#5a5e6b] leading-relaxed my-2 mb-4">
        J'allie expertise technique et vision produit pour livrer des
        solutions robustes, évolutives et élégantes. Chaque projet est une
        opportunité de créer de la valeur durable.
      </p>

      <div className="flex items-center justify-between">
        <div className="flex items-baseline gap-1.5">
          <span className="text-[30px] font-bold text-[#191a23]">{PROJECTS.length}+</span>
          <span className="text-xs text-[#5a5e6b]">Projets</span>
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