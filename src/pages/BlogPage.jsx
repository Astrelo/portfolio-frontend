import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { useLanguage } from "../context/LanguageContext.jsx";
import LanguageSwitcher from "../components/LanguageSwitcher.jsx";

const API_BASE = import.meta.env.VITE_API_URL || "";

export default function BlogPage() {
  const { t } = useLanguage();
  useDocumentTitle(t("blog_title"));
  const [posts, setPosts] = useState(null); // null = en chargement

  useEffect(() => {
    let cancelled = false;
    fetch(`${API_BASE}/api/posts`)
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (!cancelled) setPosts(data);
      })
      .catch(() => {
        if (!cancelled) setPosts([]);
      });
    return () => {
      cancelled = true;
    };
  }, []);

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
        <h1 className="font-serif text-4xl md:text-5xl font-medium mb-3">{t("blog_title")}</h1>
        <p className="text-black/60 dark:text-white/60 max-w-xl mb-12">{t("blog_subtitle")}</p>

        {posts === null && (
          <p className="text-sm text-black/40 dark:text-white/40">…</p>
        )}

        {posts !== null && posts.length === 0 && (
          <p className="text-sm text-black/50 dark:text-white/50">{t("blog_empty")}</p>
        )}

        <div className="space-y-4">
          {posts?.map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="group block rounded-2xl border border-black/10 dark:border-white/10 p-6 hover:border-black/20 dark:hover:border-white/20 transition"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  {post.published_at && (
                    <p className="text-xs text-black/40 dark:text-white/40 mb-2">
                      {new Date(post.published_at).toLocaleDateString()}
                    </p>
                  )}
                  <h2 className="text-lg font-semibold mb-2">{post.title}</h2>
                  {post.excerpt && (
                    <p className="text-sm text-black/55 dark:text-white/55 leading-relaxed">
                      {post.excerpt}
                    </p>
                  )}
                </div>
                <span className="w-8 h-8 rounded-full bg-black/5 dark:bg-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#0d0e15] group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-[#0d0e15] transition">
                  <ArrowUpRight size={15} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}