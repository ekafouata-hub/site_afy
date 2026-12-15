import type {
  GovernanceMember,
  OrganizationValue,
  TimelineMilestone,
} from "@/types/cms";

export const organizationProfile = {
  name: "Action For Youth Rights",
  acronym: "AFY",
  fullName: "Action For Youth Rights (AFY)",
  motto: "AFY, pour chaque jeune",
  legalNature: [
    "ONG béninoise",
    "Organisation à but non lucratif",
    "Organisation apolitique",
    "Organisation laïque",
  ],
  createdAtDisplay: "20 novembre 2020",
  createdAtIso: "2020-11-20",
  registrationCurrent: "Numéro ONG-310821 du 2 juin 2026",
  registrationFormer: "N°2021-4/77/PDB/SG/SAG/SA du 18 juin 2021",
  headquarters: "Quartier Sinangourou, maison KOGNONSA, Parakou, Bénin",
  city: "Parakou",
  country: "Bénin",
  email: "actionforyouthrights@gmail.com",
  phoneDisplay: "+229 01 66 30 86 25",
  phoneHref: "tel:+2290166308625",
  whatsappHref: "https://wa.me/2290166308625",
  socialHandleLabel: "Action For Youth Rights AFY",
  socialLinks: {
    facebook: undefined as string | undefined,
    linkedin: undefined as string | undefined,
    instagram: undefined as string | undefined,
    x: undefined as string | undefined,
  },
  missionOfficial:
    "Faire des plaidoyers à l'endroit des États pour le respect de leurs engagements en faveur des droits des jeunes, des enfants et des femmes dans le processus de développement durable.",
  missionExtended:
    "AFY entend promouvoir et défendre les droits des jeunes, des enfants et des femmes, en sensibilisant les États et les acteurs clés sur l'importance de respecter leurs engagements en matière de droits humains.",
  visionOfficial:
    "Une Afrique où les États respectent leurs engagements en faveur des droits des jeunes, des enfants et des femmes, avec leur implication significative dans le processus de développement durable.",
  historyParagraphs: [
    "Action For Youth Rights (AFY) est une ONG béninoise de jeunesse, à but non lucratif, apolitique et laïque, créée le 20 novembre 2020 pour porter la voix des jeunes, des enfants et des femmes et leur permettre d'exercer pleinement leurs droits.",
    "L'organisation s'inspire des engagements pris lors de la Conférence Internationale pour la Population et le Développement (CIPD+25) à Nairobi : tenir les promesses faites aux enfants et aux jeunes.",
  ],
  foundingContextReasons: [
    "Les difficultés rencontrées par certains jeunes dans l'exercice de leurs droits à la paix et à la sécurité.",
    "La montée de l'extrémisme violent et de la radicalisation.",
    "Les mariages de filles avant 18 ans et les difficultés de réintégration qui peuvent suivre.",
  ],
  actionDimensions: [
    {
      index: "01",
      title: "Défendre les droits",
      description:
        "Porter la protection des droits des jeunes, des enfants et des femmes au cœur des priorités publiques et communautaires.",
    },
    {
      index: "02",
      title: "Sensibiliser les États et les acteurs clés",
      description:
        "Mener un plaidoyer structuré pour rappeler aux institutions et aux parties prenantes le respect de leurs engagements en matière de droits humains.",
    },
    {
      index: "03",
      title: "Encourager la participation des jeunes",
      description:
        "Favoriser l'implication significative de la jeunesse dans la vie citoyenne, le dialogue social et les décisions locales.",
    },
    {
      index: "04",
      title: "Promouvoir l'égalité",
      description:
        "Agir contre les vulnérabilités spécifiques et soutenir l'autonomisation des femmes et des jeunes filles.",
    },
    {
      index: "05",
      title: "Contribuer au développement durable",
      description:
        "Relier le respect des droits fondamentaux à la paix, à la cohésion sociale et à la résilience des communautés.",
    },
  ],
} as const;

export const organizationValues: OrganizationValue[] = [
  {
    id: "leadership",
    title: "Leadership",
    description:
      "Encourager la prise d'initiative et la responsabilité citoyenne des jeunes et des femmes au service de leurs communautés.",
  },
  {
    id: "egalite",
    title: "Égalité",
    description:
      "Défendre la dignité et l'égalité d'accès aux droits, aux opportunités et à la prise de décision sans discrimination.",
  },
  {
    id: "transparence",
    title: "Transparence",
    description:
      "Inscrire la gouvernance, le suivi des actions et la relation avec les communautés et partenaires dans une exigence de clarté et de redevabilité.",
  },
  {
    id: "volontariat",
    title: "Volontariat",
    description:
      "Valoriser l'engagement libre et désintéressé des jeunes et des citoyens en faveur de l'intérêt général.",
  },
  {
    id: "tolerance",
    title: "Tolérance",
    description:
      "Cultiver le respect mutuel, l'écoute et le dialogue pacifique comme fondements du vivre-ensemble.",
  },
];

export const organizationTimeline: TimelineMilestone[] = [
  {
    dateLabel: "20 novembre 2020",
    title: "Création d'Action For Youth Rights (AFY)",
    description:
      "Fondation de l'ONG à Parakou, en réponse aux défis liés à la paix et à la sécurité des jeunes, à la montée de l'extrémisme violent, ainsi qu'aux mariages de filles avant 18 ans, dans l'esprit des engagements CIPD+25 de Nairobi.",
  },
  {
    dateLabel: "18 juin 2021",
    title: "Enregistrement administratif initial",
    description:
      "Formalisation de l'organisation sous le numéro d'enregistrement N°2021-4/77/PDB/SG/SAG/SA.",
    reference: "N°2021-4/77/PDB/SG/SAG/SA",
  },
  {
    dateLabel: "2 juin 2026",
    title: "Mise en conformité réglementaire",
    description:
      "Mise en conformité enregistrée sous le numéro officiel ONG-310821.",
    reference: "ONG-310821",
  },
];

export const governanceMembers: GovernanceMember[] = [
  {
    id: "nk-christelle",
    name: "N'KOUE Christelle",
    role: "Présidente",
    order: 1,
  },
  {
    id: "adjahossou-esther",
    name: "ADJAHOSSOU Fifame Laurence Esther",
    role: "Secrétaire générale",
    order: 2,
  },
  {
    id: "soukale-ramziath",
    name: "SOUKALE Ramziath",
    role: "Secrétaire adjointe",
    order: 3,
  },
  {
    id: "akodjenou-linda",
    name: "AKODJENOU Mimalin Linda Hunic",
    role: "Trésorière générale",
    order: 4,
  },
  {
    id: "gnahoui-anicet",
    name: "1er Jumeau Anicet David GNAHOUI",
    role: "Directeur exécutif",
    photoPath: "/images/afy/activities/afy-18.jpeg",
    photoAlt: "Portrait officiel de 1er Jumeau Anicet David GNAHOUI, Directeur exécutif d'Action For Youth Rights",
    bio: "Expert en consolidation de la paix, sécurité communautaire et médiation sociale avec plus de six ans d'expérience dans la coordination de projets humanitaires. Spécialiste des agendas « Femmes, Jeunes, Paix et Sécurité ».",
    competencies: [
      "Gestion de conflits agropastoraux",
      "Prévention de l'extrémisme violent",
      "Plaidoyer de haut niveau",
      "Suivi-évaluation de programmes",
    ],
    order: 5,
  },
];

