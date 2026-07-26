import { useEffect } from "react";

const SITE_NAME = "Astrel Zalla Ngodi";

/**
 * Met à jour le titre de l'onglet pour la page courante.
 * Usage : useDocumentTitle("Mes Projets") -> "Mes Projets — Astrel Zalla Ngodi"
 */
export function useDocumentTitle(pageTitle) {
  useEffect(() => {
    document.title = pageTitle ? `${pageTitle} — ${SITE_NAME}` : SITE_NAME;
  }, [pageTitle]);
}