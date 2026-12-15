import type { PartnerEntity } from "@/types/cms";

export const donorsList: PartnerEntity[] = [
  {
    id: "donor-eu",
    name: "Union européenne",
    kind: "donor",
    logoPath: "/images/afy/donors/bailleur-5.png",
    contextNote: "Cofinanceur des initiatives de paix, cohésion sociale et droits humains.",
    linkedProjectSlugs: ["askai"],
  },
  {
    id: "donor-educo",
    name: "Educo",
    kind: "donor",
    logoPath: "/images/afy/donors/bailleur-4.png",
    contextNote: "Bailleur partenaire notamment dans le cadre du projet ASKAÏ et ConsPaix Bàánì.",
    linkedProjectSlugs: ["askai"],
  },
  {
    id: "donor-usaid",
    name: "USAID",
    kind: "donor",
    logoPath: "/images/afy/donors/bailleur-1.png",
    contextNote: "Agence des États-Unis pour le développement international.",
  },
  {
    id: "donor-hi",
    name: "Humanité & Inclusion",
    kind: "donor",
    logoPath: "/images/afy/donors/bailleur-2.png",
    contextNote: "Organisation de solidarité internationale pour l'inclusion et la dignité.",
  },
  {
    id: "donor-wildaf",
    name: "WiLDAF Bénin",
    kind: "donor",
    logoPath: "/images/afy/donors/bailleur-3.png",
    contextNote: "Réseau Femmes, Droit et Développement en Afrique — Bénin.",
  },
  {
    id: "donor-conspaix",
    name: "ConsPaix Bàánì",
    kind: "donor",
    contextNote: "Programme de consolidation des dynamiques communautaires pour la paix dans l'Alibori.",
    linkedProjectSlugs: ["askai"],
  },
];

export const partnersList: PartnerEntity[] = [
  {
    id: "partner-roajelf",
    name: "ROAJELF Bénin",
    kind: "partner",
    logoPath: "/images/afy/partners/partenaire-1.png",
    contextNote: "Réseau Ouest Africain des Jeunes Femmes Leaders — Section Bénin.",
  },
  {
    id: "partner-nopsweco",
    name: "NOPSWECO / REMPPSAO / RESPFECO",
    kind: "partner",
    logoPath: "/images/afy/partners/partenaire-2.png",
    contextNote: "Réseau Paix et Sécurité des Femmes dans l'Espace CEDEAO.",
  },
  {
    id: "partner-unowas",
    name: "UNOWAS",
    kind: "partner",
    logoPath: "/images/afy/partners/partenaire-3.png",
    contextNote: "Bureau des Nations Unies pour l'Afrique de l'Ouest et le Sahel.",
  },
  {
    id: "partner-inf",
    name: "INF — Institut National de la Femme",
    kind: "partner",
    logoPath: "/images/afy/partners/partenaire-4.png",
    contextNote: "Institution nationale rattachée à la Présidence de la République du Bénin.",
  },
  {
    id: "partner-masm",
    name: "Ministère des Affaires Sociales et de la Microfinance",
    kind: "partner",
    logoPath: "/images/afy/partners/partenaire-5.png",
    contextNote: "Institution publique partenaire de la République du Bénin.",
  },
  {
    id: "partner-msec",
    name: "Ministère des Sports et de l'Engagement civique du Bénin",
    kind: "partner",
    contextNote: "Institution publique mentionnée dans les collaborations d'AFY.",
  },
];
