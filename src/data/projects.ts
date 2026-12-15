import type { ProjectEntry } from "@/types/cms";

export const projectsCatalog: ProjectEntry[] = [
  {
    id: "project-askai",
    slug: "askai",
    title: "ASKAÏ — Communautés unies pour la paix et la résilience économique",
    acronym: "ASKAÏ",
    status: "published",
    projectStateLabel: "Projet programmé / en cours (juillet 2026 – décembre 2027)",
    summary:
      "Initiative de 18 mois dédiée à la prévention de l'extrémisme violent dans les localités de Karimama, Birni-Lafia et Bogo-Bogo, combinant soutien aux activités génératrices de revenus et cohésion sociale.",
    detailedDescription:
      "Déployé sur une durée de 18 mois (de juillet 2026 à décembre 2027) dans les localités de Karimama, Birni-Lafia et Bogo-Bogo, le projet ASKAÏ vise la prévention de l'extrémisme violent à travers le renforcement du tissu associatif local et la résilience économique. Il prévoit l'accompagnement de 18 associations locales — 9 associations de jeunes et 9 associations de femmes — ainsi que le déploiement de 54 initiatives de cohésion sociale.",
    objectives: [
      "Contribuer à la prévention de l'extrémisme violent dans les zones ciblées.",
      "Soutenir le développement d'activités génératrices de revenus au profit des organisations accompagnées.",
      "Renforcer la cohésion sociale et le dialogue communautaire à travers des initiatives locales concertées.",
    ],
    domainSlugs: [
      "paix-et-securite",
      "resilience-sociale-et-autonomisation-de-la-femme",
      "participation-citoyenne",
    ],
    localities: ["Karimama", "Birni-Lafia", "Bogo-Bogo"],
    startDate: "Juillet 2026",
    endDate: "Décembre 2027",
    duration: "18 mois",
    beneficiarySummary:
      "18 associations accompagnées au total, réparties équitablement entre 9 associations de jeunes et 9 associations de femmes.",
    indicators: [
      {
        label: "Durée d'exécution",
        value: "18 mois",
        detail: "Juillet 2026 à décembre 2027",
      },
      {
        label: "Associations accompagnées",
        value: "18",
        detail: "9 associations de jeunes et 9 associations de femmes",
      },
      {
        label: "Initiatives de cohésion sociale",
        value: "54",
        detail: "Prévues dans le cadre du projet",
      },
      {
        label: "Localités d'intervention",
        value: "3",
        detail: "Karimama, Birni-Lafia et Bogo-Bogo",
      },
    ],
    interventions: [
      "Soutien aux activités génératrices de revenus (AGR) portées par les associations de jeunes et de femmes.",
      "Appui à la mise en œuvre d'initiatives communautaires de cohésion sociale et de prévention des tensions.",
    ],
    donors: ["Educo", "ConsPaix Bàánì"],
    partners: ["Union européenne"],
    heroImagePath: "/images/afy/activities/afy-16.jpeg",
    heroImageAlt:
      "Membres de la communauté et équipe d'AFY réunis autour de la banderole du projet ASKAÏ à Karimama",
    heroImageCaption:
      "Terrain ASKAÏ — Mobilisation communautaire à Karimama autour du projet « Communautés unies pour la paix et la résilience économique (ASKAÏ) ».",
    galleryImages: [
      {
        src: "/images/afy/activities/afy-16.jpeg",
        alt: "Photo de groupe autour de la banderole du projet ASKAÏ à Karimama",
        caption: "Mobilisation communautaire dans la commune de Karimama — Projet ASKAÏ.",
        isIllustrative: false,
      },
      {
        src: "/images/afy/activities/afy-06.jpeg",
        alt: "Sensibilisation en milieu scolaire à Karimama dans le cadre du projet ASKAÏ",
        caption: "Sensibilisation en milieu scolaire à Karimama — Projet ASKAÏ.",
        isIllustrative: false,
      },
      {
        src: "/images/afy/activities/afy-08.jpeg",
        alt: "Causerie communautaire avec des femmes dans la zone d'intervention",
        caption: "Échanges de proximité avec les groupements de femmes.",
        isIllustrative: false,
      },
      {
        src: "/images/afy/activities/afy-15.jpeg",
        alt: "Remise de matériel de sensibilisation aux représentants communautaires",
        caption: "Remise d'équipement de sensibilisation aux relais communautaires.",
        isIllustrative: false,
      },
    ],
    documents: [
      {
        title: "Fiche de présentation institutionnelle ASKAÏ",
        format: "Document CMS",
        status: "pending",
      },
    ],
  },
  {
    id: "project-lead-fefi-leader",
    slug: "lead-fefi-leader",
    title: "Lead Fefi, Leader",
    acronym: "Lead Fefi, Leader",
    status: "draft",
    projectStateLabel: "Brouillon administrable — Information à compléter",
    summary:
      "Entrée projet enregistrée en brouillon dans le CMS en attente de description détaillée, des objectifs, du calendrier et des partenaires officiels.",
    detailedDescription: "",
    objectives: [],
    domainSlugs: [],
    localities: [],
    indicators: [],
    interventions: [],
    donors: [],
    partners: [],
    galleryImages: [],
    documents: [],
  },
];
