import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Compass } from "lucide-react";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";

export default function NotFoundPage() {
  useDocumentTitle("Page introuvable");

  return (
    <div className="min-h-screen bg-white text-[#0d0e15] dark:bg-[#0d0e15] dark:text-white transition-colors flex items-center justify-center p-6">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 rounded-full bg-black/5 dark:bg-white/10 flex items-center justify-center mx-auto mb-6">
          <Compass size={28} className="text-[#4c3bcf] dark:text-[#8b7cf6]" />
        </div>
        <h1 className="font-serif text-3xl md:text-4xl font-medium mb-3">Page introuvable</h1>
        <p className="text-black/60 dark:text-white/60 leading-relaxed mb-8">
          La page que tu cherches n'existe pas ou a été déplacée. Retourne à
          l'accueil ou jette un œil à mes projets.
        </p>
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <Link
            to="/"
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#0d0e15] text-white dark:bg-white dark:text-[#0d0e15] font-medium text-sm hover:scale-105 transition"
          >
            <ArrowLeft size={16} />
            Retour à l'accueil
          </Link>
          <Link
            to="/projects"
            className="px-6 py-3 rounded-full border border-black/20 dark:border-white/20 font-medium text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
          >
            Voir mes projets
          </Link>
        </div>
      </div>
    </div>
  );
}