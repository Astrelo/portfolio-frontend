import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["favicon.svg"],
      manifest: {
        name: "Astrel Zalla Ngodi — Portfolio",
        short_name: "Astrel Portfolio",
        description:
          "Portfolio d'Astrel Zalla Ngodi, développeur full-stack (React · Laravel), Rabat, Maroc.",
        theme_color: "#191a23",
        background_color: "#191a23",
        display: "standalone",
        start_url: "/",
        icons: [
          {
            src: "/icons/icon-192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "/icons/icon-512.png",
            sizes: "512x512",
            type: "image/png",
          },
          {
            src: "/icons/icon-maskable-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
      },
      workbox: {
        // Met en cache les pages/assets déjà visités pour un vrai accès hors-ligne
        globPatterns: ["**/*.{js,css,html,svg,png,jpg,jpeg,woff2}"],
        runtimeCaching: [
          {
            // Les appels à l'API restent réseau-uniquement : pas de contenu
            // périmé (candidatures, formulaire de contact, etc.)
            urlPattern: /\/api\//,
            handler: "NetworkOnly",
          },
        ],
      },
    }),
  ],
  server: {
    port: 5173,
    proxy: {
      // évite les soucis CORS en dev : le front appelle /api/... et Vite relaie vers Laravel
      "/api": {
        target: "http://127.0.0.1:8000",
        changeOrigin: true,
      },
    },
  },
});