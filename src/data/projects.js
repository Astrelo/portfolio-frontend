export const PROJECTS = [
  {
    slug: "telemedecine",
    title: "Plateforme de Télémédecine",
    stack: "React · Laravel",
    tag: "Full-Stack",
    summary:
      "Diagnostic assisté, gestion des données patients et détection précoce de pathologies.",
    description:
      "Application de télémédecine pensée pour le diagnostic assisté, la gestion sécurisée des données patients, des outils de prévention et de suivi, et la détection précoce de pathologies endémiques. Frontend React, backend Laravel.",
    highlights: ["Diagnostic assisté", "Gestion des données patients", "Suivi & prévention"],
    // TODO: remplace par le vrai nom du repo GitHub, ex: "telemedecine-app"
    repoUrl: "https://github.com/Astrelo/REMPLACE-PAR-LE-NOM-DU-REPO",
    // TODO: place une capture dans public/projects/ et mets le chemin ici, ex: "/projects/telemedecine.png"
    image: null,
  },
  {
    slug: "rca-consulaire",
    title: "Application Consulaire RCA",
    stack: "Laravel 12",
    tag: "Backend",
    summary:
      "Portail de services consulaires pour l'Ambassade de Centrafrique au Maroc.",
    description:
      "Application web complète pour les services consulaires de l'Ambassade de la République Centrafricaine au Maroc. Gestion des dossiers, upload de documents, paiement en ligne, et accès par rôle (admin / agent / citoyen / visiteur). Page d'accueil publique aux couleurs du drapeau.",
    highlights: ["Accès par rôle", "Dépôt de dossiers", "Paiement en ligne"],
    repoUrl: "https://github.com/Astrelo/REMPLACE-PAR-LE-NOM-DU-REPO",
    image: null,
  },
  {
    slug: "stockflow",
    title: "StockFlow",
    stack: "Web app",
    tag: "Gestion",
    summary: "Application de gestion de stock avec tableau de bord complet.",
    description:
      "Application de gestion de stock construite en français : tableau de bord complet, opérations CRUD, export CSV, persistance des données, tarification en dirhams marocains (MAD).",
    highlights: ["Tableau de bord", "Export CSV", "CRUD complet"],
    repoUrl: "https://github.com/Astrelo/REMPLACE-PAR-LE-NOM-DU-REPO",
    image: null,
  },
  {
    slug: "siem-pfa",
    title: "SIEM Intelligent (PFA)",
    stack: "Snort IDS · Random Forest",
    tag: "Cybersécurité",
    summary: "Système de détection d'intrusion combinant IDS et machine learning.",
    description:
      "Projet académique (PFA) implémentant un système SIEM intelligent combinant Snort IDS et un modèle de machine learning Random Forest, déployé sur un environnement de lab Debian/VMware.",
    highlights: ["Snort IDS", "Random Forest", "Lab Debian/VMware"],
    repoUrl: "https://github.com/Astrelo/REMPLACE-PAR-LE-NOM-DU-REPO",
    image: null,
  },
  {
    slug: "acl-vlan-pfe",
    title: "ACL sur Réseau VLAN Multi-services (PFE)",
    stack: "GNS3 · Cisco · FortiGate",
    tag: "Réseaux & Sécurité",
    summary: "Projet de fin d'études sur la sécurisation d'un réseau VLAN multi-services.",
    description:
      "Projet de fin d'études Master 2 : implémentation d'ACL dans un réseau VLAN multi-services, avec un routeur Cisco IOSv en router-on-a-stick, un pare-feu FortiGate 8.0, Snort IDS, supervision Zabbix, un serveur web Alpine Linux et du scripting Python/Paramiko. Documenté dans un rapport LaTeX complet.",
    highlights: ["Router-on-a-stick", "FortiGate + Snort", "Supervision Zabbix"],
    repoUrl: "https://github.com/Astrelo/REMPLACE-PAR-LE-NOM-DU-REPO",
    image: null,
  },
];