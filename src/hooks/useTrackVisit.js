import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const API_BASE = import.meta.env.VITE_API_URL || "";

// Identifiant anonyme généré une fois par appareil/navigateur, stocké en
// local, pour ne pas compter plusieurs fois le même visiteur comme "unique"
// à chaque rechargement de page.
function getSessionId() {
  let id = localStorage.getItem("portfolio-session-id");
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem("portfolio-session-id", id);
  }
  return id;
}

export function useTrackVisit() {
  const location = useLocation();

  useEffect(() => {
    const sessionId = getSessionId();

    fetch(`${API_BASE}/api/visits`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path: location.pathname, session_id: sessionId }),
    }).catch(() => {
      // Silencieux : un compteur de visites qui échoue ne doit jamais
      // perturber la navigation du visiteur.
    });
  }, [location.pathname]);
}