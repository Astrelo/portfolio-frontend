import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Mail, Github, Linkedin, Send, Loader2 } from "lucide-react";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { useLanguage } from "../context/LanguageContext.jsx";
import LanguageSwitcher from "../components/LanguageSwitcher.jsx";

const EMAIL = "zallaastrel@gmail.com";
const GITHUB_URL = "https://github.com/Astrelo";
const LINKEDIN_URL = "https://www.linkedin.com/in/astrel-du-chemin-zalla-ngodi-4b44a727a/";

// En dev, Vite proxy /api vers Laravel (voir vite.config.js). En prod, définis
// VITE_API_URL dans les variables d'environnement Vercel (ex: https://api.tondomaine.com).
const API_BASE = import.meta.env.VITE_API_URL || "";

export default function ContactPage() {
  const { t } = useLanguage();
  useDocumentTitle(t("contact_title"));
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch(`${API_BASE}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Échec de l'envoi");

      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus("error");
    }
  }

  return (
    <div className="min-h-screen bg-white text-[#0d0e15] dark:bg-[#0d0e15] dark:text-white transition-colors">
      <header className="max-w-3xl mx-auto px-6 md:px-10 pt-10 pb-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-sm text-black/60 dark:text-white/60 hover:text-black dark:hover:text-white transition w-fit">
          <ArrowLeft size={16} />
          {t("nav_home")}
        </Link>
        <LanguageSwitcher variant="light" />
      </header>

      <main className="max-w-3xl mx-auto px-6 md:px-10 pb-24 grid md:grid-cols-2 gap-12">
        <div>
          <h1 className="font-serif text-4xl md:text-5xl font-medium mb-4">{t("contact_title")}</h1>
          <p className="text-black/60 dark:text-white/60 leading-relaxed mb-8">
            {t("contact_intro")}
          </p>

          <div className="space-y-3">
            <a href={`mailto:${EMAIL}`} className="flex items-center gap-3 p-4 rounded-2xl bg-black/[0.03] dark:bg-white/[0.04] border border-black/10 dark:border-white/10 hover:border-black/25 dark:hover:border-white/25 transition">
              <div className="w-10 h-10 rounded-full bg-black/5 dark:bg-white/10 flex items-center justify-center flex-shrink-0">
                <Mail size={18} />
              </div>
              <div>
                <div className="text-sm font-semibold">Email</div>
                <div className="text-xs text-black/50 dark:text-white/50">{EMAIL}</div>
              </div>
            </a>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-4 rounded-2xl bg-black/[0.03] dark:bg-white/[0.04] border border-black/10 dark:border-white/10 hover:border-black/25 dark:hover:border-white/25 transition">
              <div className="w-10 h-10 rounded-full bg-black/5 dark:bg-white/10 flex items-center justify-center flex-shrink-0">
                <Github size={18} />
              </div>
              <div>
                <div className="text-sm font-semibold">GitHub</div>
                <div className="text-xs text-black/50 dark:text-white/50">github.com/Astrelo</div>
              </div>
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-4 rounded-2xl bg-black/[0.03] dark:bg-white/[0.04] border border-black/10 dark:border-white/10 hover:border-black/25 dark:hover:border-white/25 transition">
              <div className="w-10 h-10 rounded-full bg-black/5 dark:bg-white/10 flex items-center justify-center flex-shrink-0">
                <Linkedin size={18} />
              </div>
              <div>
                <div className="text-sm font-semibold">LinkedIn</div>
                <div className="text-xs text-black/50 dark:text-white/50">Astrel du Chemin Zalla Ngodi</div>
              </div>
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs text-black/50 dark:text-white/50 mb-1.5 block">{t("contact_form_name")}</label>
            <input required name="name" value={form.name} onChange={handleChange} className="w-full bg-black/[0.03] dark:bg-white/[0.04] border border-black/10 dark:border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-black/30 dark:focus:border-white/30 transition" />
          </div>
          <div>
            <label className="text-xs text-black/50 dark:text-white/50 mb-1.5 block">{t("contact_form_email")}</label>
            <input required type="email" name="email" value={form.email} onChange={handleChange} className="w-full bg-black/[0.03] dark:bg-white/[0.04] border border-black/10 dark:border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-black/30 dark:focus:border-white/30 transition" />
          </div>
          <div>
            <label className="text-xs text-black/50 dark:text-white/50 mb-1.5 block">{t("contact_form_message")}</label>
            <textarea required name="message" value={form.message} onChange={handleChange} rows={5} className="w-full bg-black/[0.03] dark:bg-white/[0.04] border border-black/10 dark:border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-black/30 dark:focus:border-white/30 transition resize-none" />
          </div>
          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full flex items-center justify-center gap-2 bg-[#0d0e15] text-white dark:bg-white dark:text-[#0d0e15] font-medium text-sm py-3.5 rounded-xl hover:scale-[1.02] transition disabled:opacity-60 disabled:hover:scale-100"
          >
            {status === "sending" ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                {t("contact_form_sending")}
              </>
            ) : (
              <>
                <Send size={16} />
                {t("contact_form_send")}
              </>
            )}
          </button>
          {status === "sent" && (
            <p className="text-xs text-emerald-600 dark:text-emerald-400 text-center">
              {t("contact_form_sent")}
            </p>
          )}
          {status === "error" && (
            <p className="text-xs text-red-500 text-center">
              {t("contact_form_error")} {EMAIL}.
            </p>
          )}
        </form>
      </main>
    </div>
  );
}