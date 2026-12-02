// src/data/portfolio.ts

export interface Project {
  id: string;
  title: string;
  tag: string;
  subtitle: string;
  description: string;
  highlights: string[];
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  summary: string;
  achievements: string[];
  stack: string[];
}

export interface StackCategory {
  title: string;
  skills: string[];
}

export const PROFILE = {
  name: "Illona Saboundjian",
  role: "Développeuse Full Stack React / Node.js / PostgreSQL",
  availability:
    " Disponible immédiatement CDI/CDD - Mobile en Île-de-France et en région.",
  location: "Île-de-France / Mobile (Morsang-sur-Orge, 91)",
  heroHeadline:
    "Je conçois des applications web et mobiles robustes, de l'architecture API à l'interface utilisateur.",
  heroSubheadline:
    "Développeuse Full Stack React / Node.js diplômée d'un Mastère (RNCP Niveau 7) avec un parcours alliant systèmes industriels et ingénierie logicielle chez Esme Solutions.",
  email: "sabouillona@gmail.com",
  github: "https://github.com/IllonaSab",
  linkedin: "https://www.linkedin.com/in/illona-saboundjian/",
  cvUrl: "/cv.pdf",
};

export const PROJECTS: Project[] = [
  {
    id: "healis",
    title: "Healis",
    tag: "Projet de fin d'études - Phare",
    subtitle: "Application mobile de suivi santé",
    description:
      "Conception et développement d'une application mobile de suivi santé cross-platform avec architecture full stack complète, authentification sécurisée, paiements intégrés et fonctionnalités d'IA.",
    highlights: [
      "Conception et développement de l'application mobile avec React Native et du back-end en Node.js",
      "Modélisation de la base de données PostgreSQL et développement de l'API REST avec Prisma ORM",
      "Intégration de l'authentification OAuth, des paiements sécurisés via Stripe et des fonctionnalités d'IA avec Mistral AI API",
      "Mise en place de l'automatisation du déploiement et des tests via GitHub Actions",
    ],
    stack: [
      "React Native",
      "Node.js",
      "PostgreSQL",
      "Prisma ORM",
      "Mistral AI API",
      "Stripe",
      "OAuth",
      "GitHub Actions",
    ],
    githubUrl: "https://github.com/IllonaSab/Healis_IS",
    featured: true,
  },
  {
    id: "esme-ai",
    title: "Agents IA - Automatisation GTB",
    tag: "Projet professionnel",
    subtitle:
      "Esme Solutions - Génération automatisée d'interfaces (synoptiques, DataPoint Viewers)",
    description:
      "Conception et déploiement d'agents IA sous Microsoft Copilot Studio permettant aux techniciens GSI d'automatiser la génération de scripts JSON complexes pour la création de DataPoint Viewers et de pages synoptiques animées.",
    highlights: [
      "Automatisation de la génération d'interfaces de supervision (synoptiques, DataPoint Viewers) à partir de scripts JSON assistés par IA",
      "Structuration de prompts et schémas de validation JSON garantissant la fiabilité technique des configurations générées",
    ],
    stack: [
      "Microsoft Copilot Studio",
      "JSON",
      "Ingénierie de Prompts",
      "Automatisation",
    ],
    featured: true,
  },
  {
    id: "ticketing",
    title: "Ticketing Tool",
    tag: "Projet scolaire",
    subtitle: "Application full stack de gestion de tickets",
    description:
      "Développement d'un outil de gestion de tickets full stack complet avec authentification sécurisée, protection des routes et tableau de bord analytique.",
    highlights: [
      "Développement de l'application full stack avec Next.js, React et TypeScript",
      "Mise en place de l'authentification (inscription, connexion) avec JWT stocké dans des cookies HTTPOnly",
      "Sécurisation des routes via middleware et Server Actions",
      "Développement d'un tableau de bord avec graphiques, filtres et rendu SSR",
    ],
    stack: ["Next.js", "React", "TypeScript", "Strapi", "SQLite", "JWT"],
    githubUrl: "https://github.com/IllonaSab/TicketingTool",
    featured: false,
  },
  {
    id: "marketium",
    title: "Marketium",
    tag: "Projet scolaire",
    subtitle: "Application web e-commerce & gestion de catalogue",
    description:
      "Application web développée dans le cadre d'un projet scolaire permettant la gestion complète d'un catalogue produits, le parcours d'achat utilisateur et le suivi des commandes.",
    highlights: [
      "Catalogue produits dynamique avec recherche, filtrage par catégories et fiches détaillées",
      "Gestion complète du panier, authentification utilisateur et tunnel de commande",
      "Interface d'administration dédiée à l'ajout, la modification et le suivi des stocks",
    ],
    stack: ["React.js", "TypeScript", "Node.js", "PostgreSQL"],
    githubUrl: "https://github.com/IllonaSab/Marketium",
    featured: false,
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "esme-dev",
    role: "Développeuse - Alternance",
    company: "Esme Solutions",
    location: "Ivry-sur-Seine (94)",
    period: "09/2024 - 09/2026",
    type: "Alternance",
    summary:
      "Automatisation de la génération d'interfaces de supervision (synoptiques, DataPoint Viewers) via agents IA et scripts JSON, paramétrage de logique de pilotage GTB, diagnostic d'incidents et accompagnement des utilisateurs (documentation et formation).",
    achievements: [
      "Développement et maintenance de fonctionnalités pour les applications internes de l'entreprise",
      "Automatisation de la génération d'interfaces (synoptiques, DataPoint Viewers) à partir de scripts JSON assistés par IA",
      "Conception d'algorithmes de pilotage automatisé et optimisation des flux de données",
      "Diagnostic et résolution d'incidents techniques, avec suivi des tickets de support",
      "Rédaction de documentation technique et formation des utilisateurs internes",
    ],
    stack: [
      "JSON",
      "Microsoft Copilot Studio",
      "Documentation technique",
      "Automatisation",
      "Mise à jour d'automates",
    ],
  },
  {
    id: "esme-prep",
    role: "Préparatrice d'affaires - Alternance",
    company: "Esme Solutions",
    location: "Ivry-sur-Seine (94)",
    period: "09/2023 - 09/2024",
    type: "Alternance",
    summary:
      "Programmation d'automates industriels, validation de systèmes embarqués et standardisation documentaire.",
    achievements: [
      "Programmation et intégration d'automates industriels UC4-DB70",
      "Conduite des tests fonctionnels et validation de systèmes embarqués, sur banc de test puis lors des interventions sur site",
      "Standardisation de la documentation technique et optimisation des plans d'exécution",
    ],
    stack: [
      "Automates UC4-DB70",
      "Systèmes embarqués",
      "Tests fonctionnels",
      "Documentation technique",
    ],
  },
];

export const EDUCATION = [
  {
    degree: "Mastère Expert Développement Full Stack - RNCP 39583 (Niveau 7)",
    school: "Ynov Paris Campus, Nanterre (92)",
    period: "09/2024 - 09/2026",
  },
  {
    degree:
      "BUT Génie Électrique et Informatique Industrielle (GEII) - Parcours Électronique et Systèmes Embarqués (ESE)",
    school: "IUT Évry Val d'Essonne, Évry-Courcouronnes (91)",
    period: "09/2021 - 09/2024",
  },
];

export const STACK: StackCategory[] = [
  {
    title: "Langages",
    skills: ["TypeScript", "JavaScript", "SQL", "HTML5", "CSS3"],
  },
  {
    title: "Frontend & Mobile",
    skills: ["React.js", "React Native (Expo)", "Tailwind CSS"],
  },
  {
    title: "Backend & Bases de données",
    skills: ["Node.js", "Express.js", "PostgreSQL", "Prisma ORM"],
  },
  {
    title: "IA",
    skills: ["Mistral AI API", "Claude", "Microsoft Copilot Studio"],
  },
  {
    title: "Sécurité & Paiement",
    skills: ["Authentification", "JWT", "Stripe"],
  },
  {
    title: "Outils, Design & Déploiement",
    skills: ["GitHub", "Vercel", "Figma"],
  },
  {
    title: "Explorées en projet & Intégrations",
    skills: ["Angular", "Next.js", "GraphQL", "Stripe", "OAuth"],
  },
];
