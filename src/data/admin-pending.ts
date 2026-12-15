import type { PendingAdminItem } from "@/types/cms";

export const pendingAdminItems: PendingAdminItem[] = [
  {
    id: "project-lead-fefi",
    category: "Projets",
    label: "Fiche détaillée du projet « Lead Fefi, Leader »",
    status: "Information à compléter",
    details:
      "Entrée créée en brouillon (status: draft). Renseigner le résumé, les objectifs, les localités, la période et les partenaires avant publication.",
  },
  {
    id: "social-urls",
    category: "Communication",
    label: "URLs directes des réseaux sociaux « Action For Youth Rights AFY »",
    status: "Information à compléter",
    details:
      "Obtenir les liens directs officiels (Facebook, LinkedIn, Instagram, etc.) avant de les activer dans le footer et la page contact.",
  },
  {
    id: "governance-founder",
    category: "Gouvernance",
    label: "Clarification du statut Fondateur / Président et portraits/biographies des autres membres",
    status: "En attente de validation",
    details:
      "Confirmer le titre exact du fondateur (non attribué au Directeur exécutif sans confirmation) et ajouter si souhaité les portraits et biographies des autres membres du bureau.",
  },
  {
    id: "module-donations",
    category: "Modules activables",
    label: "Modalités officielles de dons (Mobile Money / carte / reçu)",
    status: "En attente de validation",
    details:
      "Module désactivé par défaut (NEXT_PUBLIC_FEATURE_DONATIONS=false). Ne jamais activer sans prestataire officiel validé par AFY.",
  },
  {
    id: "module-blog",
    category: "Modules activables",
    label: "Confirmation du module Actualités / Blog et premières publications",
    status: "En attente de validation",
    details:
      "Le module éditorial est prêt (NEXT_PUBLIC_FEATURE_NEWS). Activer et publier des articles depuis le CMS dès validation.",
  },
  {
    id: "domain-legal",
    category: "Déploiement & Juridique",
    label: "Nom de domaine officiel, responsable de gestion du site et validation juridique de la politique de confidentialité",
    status: "Information à compléter",
    details:
      "Mettre à jour NEXT_PUBLIC_SITE_URL et faire valider juridiquement le texte proposé dans /politique-de-confidentialite selon le cadre béninois (APDP).",
  },
];
