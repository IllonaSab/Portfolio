import React from "react";

const PROJECTS = [
  {
    id: "esme-ai",
    category: "Projet Pro · Esme Solutions",
    isPro: true,
    title: "Agents IA — Automatisation GTB",
    subtitle: "Outils internes de génération technique",
    description:
      "Conception et déploiement de deux agents IA sous Microsoft Copilot Studio (via prompts structurés et validation JSON) pour automatiser la création de vues techniques et synoptiques animés.",
    image: "/copilot.png",
    macros: ["75% Prompt & IA", "25% Structuration JSON"],
    benefits: [
      "Temps de production divisé par 3 pour les équipes terrain",
      "Validation stricte des sorties par schémas JSON",
      "Documentation technique et formation des utilisateurs",
    ],
    ingredients: ["Copilot Studio", "JSON Schema", "Prompt Engineering", "GTB / GSI"],
  },
  {
    id: "healis",
    category: "Projet Perso & Scolaire",
    title: "Healis",
    subtitle: "Application mobile de suivi émotionnel et nutritionnel",
    description:
      "Application mobile dédiée à l'accompagnement des personnes en rétablissement de TCA : suivi des repas et des émotions, analyse IA bienveillante et architecture monorepo testée.",
    image: "/healis.png",
    githubUrl: "https://github.com/IllonaSab/Healis_IS",
    macros: ["45% Back-End & Tests", "40% Mobile", "15% IA"],
    benefits: [
      "Architecture monorepo (Expo SDK 54 + API REST Express 5 & Prisma 7)",
      "Authentification sécurisée JWT et base relationnelle PostgreSQL 17",
      "14 tests automatisés avec Jest, pipeline CI/CD GitHub Actions et déploiement Render",
    ],
    ingredients: [
      "React Native",
      "Expo",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
      "Mistral AI",
      "Jest",
    ],
  },
  {
    id: "ticketing",
    category: "Projet Scolaire",
    title: "Ticketing Tool",
    subtitle: "Gestion de tickets inspirée de GitHub Issues",
    description:
      "Application full stack de suivi de tickets avec rendu côté serveur (SSR), mutations via Server Actions, tableau de bord analytique et filtres multicritères.",
    image: "/ticketing.svg",
    githubUrl: "https://github.com/IllonaSab/TicketingTool",
    macros: ["65% Front-End & SSR", "35% Back-End & Auth"],
    benefits: [
      "Architecture sans fetch client : chargement SSR et mutations via Server Actions",
      "Authentification Strapi 5 avec JWT stocké en cookie HTTPOnly et middleware de protection",
      "Tableau de bord avec graphiques Recharts, validation Zod et filtres par statut et label",
    ],
    ingredients: ["Next.js", "React", "TypeScript", "Strapi", "Sass", "Zod", "Recharts", "SQLite"],
  },
  {
    id: "marketium",
    category: "Projet Scolaire",
    title: "Marketium",
    subtitle: "Plateforme éditoriale connectée en GraphQL",
    description:
      "Application web développée sous Angular 21 lors d'un workshop front-end : navigation par catégories, articles dynamiques, pagination et espace membre complet.",
    image: "/marketium.svg",
    githubUrl: "https://github.com/IllonaSab/Marketium",
    macros: ["70% Front-End & GraphQL", "30% Back-End & CMS"],
    benefits: [
      "Consommation de l'API GraphQL de Strapi 5 via Apollo Angular et RxJS",
      "Articles avec slugs dynamiques, pagination et filtrage par catégorie",
      "Parcours complet d'authentification (inscription, connexion, mot de passe oublié et profil /account)",
    ],
    ingredients: ["Angular", "TypeScript", "GraphQL", "Apollo", "RxJS", "Strapi", "SCSS", "SQLite"],
  },
  {
    id: "portfolio",
    category: "Projet Perso",
    title: "Portfolio Personnel",
    subtitle: "Identité visuelle & site vitrine",
    description:
      "Création complète de mon portfolio minimaliste pour présenter mon parcours, mes réalisations et mes compétences techniques.",
    image: "/logo.svg",
    githubUrl: "https://github.com/IllonaSab/Portfolio",
    macros: ["90% Front-End", "10% Déploiement"],
    benefits: [
      "Direction artistique éditoriale (crème, anthracite, terracotta)",
      "Intégration responsive avec Next.js et Tailwind CSS",
      "Déploiement continu sur Vercel",
    ],
    ingredients: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
  },
];

export default function Projects() {
  return (
    <section id="projets" className="py-24 px-6 border-b border-[#E2DBD0] bg-[#F6F2EC]">
      <div className="max-w-5xl mx-auto">
        <div className="mb-14">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#C46851] mb-2">
            01 / Valeurs Techniques
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold text-[#18181B]">
            La composition de mes <span className="text-[#C46851]">projets</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="rounded-3xl bg-[#FDFBF7] border border-[#E2DBD0] p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E2DBD0]">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      project.isPro
                        ? "bg-[#18181B] text-[#F6F2EC]"
                        : "bg-[#C46851]/15 text-[#C46851]"
                    }`}
                  >
                    {project.category}
                  </span>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Code source GitHub de ${project.title}`}
                      className="p-1.5 rounded-full hover:bg-[#F6F2EC] transition-opacity hover:opacity-75"
                    >
                      <img src="/github.svg" alt="" className="w-4 h-4" />
                    </a>
                  )}
                </div>

                <h3 className="text-2xl font-semibold text-[#18181B]">{project.title}</h3>
                <p className="text-xs font-medium uppercase tracking-wide text-[#C46851] mt-0.5 mb-4">
                  {project.subtitle}
                </p>

                <div className="rounded-2xl bg-[#F6F2EC] border border-[#E2DBD0] p-4 mb-5 flex justify-center">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-32 w-full object-contain mix-blend-multiply"
                  />
                </div>

                <p className="text-sm text-[#3F3F46] mb-5 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 py-3 mb-5 border-y border-[#E2DBD0]">
                  {project.macros.map((macro) => (
                    <span
                      key={macro}
                      className="text-xs font-medium px-2.5 py-1 rounded-md bg-[#F6F2EC] text-[#18181B]"
                    >
                      {macro}
                    </span>
                  ))}
                </div>

                <ul className="space-y-1.5 mb-6 text-sm text-[#52525B]">
                  {project.benefits.map((item) => (
                    <li key={item}>
                      <span className="text-[#C46851] mr-2">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-[#E2DBD0]">
                <p className="text-xs font-medium uppercase tracking-wider text-[#71717A] mb-2">
                  Ingrédients
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.ingredients.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2.5 py-0.5 rounded-full bg-[#F6F2EC] text-[#3F3F46] border border-[#E2DBD0]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}