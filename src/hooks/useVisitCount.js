import { useEffect, useState } from "react";

const API_BASE = import.meta.env.VITE_API_URL || "";

export function useVisitCount() {
  const [count, setCount] = useState(null); // null tant que ce n'est pas encore chargé

  useEffect(() => {
    let cancelled = false;

    fetch(`${API_BASE}/api/visits/count`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data) setCount(data);
      })
      .catch(() => {
        // Si le backend n'est pas joignable, on n'affiche simplement rien.
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return count; // null ou { total, unique_sessions }
}