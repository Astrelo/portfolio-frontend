import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { useLanguage } from "../context/LanguageContext.jsx";
import LanguageSwitcher from "../components/LanguageSwitcher.jsx";

const API_BASE = import.meta.env.VITE_API_URL || "";

export default function BlogPostPage() {
  const { slug } = useParams();
  const { t } = useLanguage();
  const [post, setPost] = useState(null); // null = chargement ou introuvable
  const [notFound, setNotFound] = useState(false);

  useDocumentTitle(post ? post.title : t("blog_title"));

  useEffect(() => {
    let cancelled = false;
    setPost(null);
    setNotFound(false);

    fetch(`${API_BASE}/api/posts/${slug}`)
      .then((res) => {
        if (!res.ok) throw new Error("not found");
        return res.json();
      })
      .then((data) => {
        if (!cancelled) setPost(data);
      })
      .catch(() => {
        if (!cancelled) setNotFound(true);
      });

    return () => {
      cancelled = true;
    };
  }, [slug]);

  return (
    <div className="min-h-screen bg-white text-[#0d0e15] dark:bg-[#0d0e15] dark:text-white transition-colors">
      <header className="max-w-3xl mx-auto px-6 md:px-10 pt-10 pb-6 flex items-center justify-between">
        <Link
          to="/blog"
          className="flex items-center gap-2 text-sm text-black/60 dark:text-white/60 hover:text-black dark:hover:text-white transition"
        >
          <ArrowLeft size={16} />
          {t("blog_back")}
        </Link>
        <LanguageSwitcher variant="light" />
      </header>

      <main className="max-w-3xl mx-auto px-6 md:px-10 pb-24">
        {notFound && (
          <p className="text-sm text-black/50 dark:text-white/50">{t("blog_empty")}</p>
        )}

        {post && (
          <>
            {post.published_at && (
              <p className="text-xs text-black/40 dark:text-white/40 mb-3">
                {new Date(post.published_at).toLocaleDateString()}
              </p>
            )}
            <h1 className="font-serif text-3xl md:text-5xl font-medium mb-8">{post.title}</h1>

            <div className="space-y-4 text-black/75 dark:text-white/75 leading-relaxed text-base">
              {post.content
                .split("\n\n")
                .filter((p) => p.trim().length > 0)
                .map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}