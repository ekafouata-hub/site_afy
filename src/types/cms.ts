export type PublishStatus = "published" | "draft";

export interface OrganizationValue {
  id: string;
  title: string;
  description: string;
}

export interface TimelineMilestone {
  dateLabel: string;
  title: string;
  description: string;
  reference?: string;
}

export interface GovernanceMember {
  id: string;
  name: string;
  role: string;
  bio?: string;
  competencies?: string[];
  photoPath?: string;
  photoAlt?: string;
  order: number;
}

export interface PartnerEntity {
  id: string;
  name: string;
  kind: "donor" | "partner";
  logoPath?: string;
  websiteUrl?: string;
  contextNote?: string;
  linkedProjectSlugs?: string[];
}

export interface InterventionDomain {
  id: string;
  slug: string;
  indexNumber: string;
  title: string;
  editorialSummary: string;
  institutionalContext: string;
  imagePath: string;
  imageAlt: string;
  imageCaption: string;
  featuredSize?: "wide" | "tall" | "standard";
  linkedProjectSlugs: string[];
}

export interface ProjectIndicator {
  label: string;
  value: string;
  detail?: string;
}

export interface ProjectDocument {
  title: string;
  format: string;
  status: "available" | "pending";
  url?: string;
}

export interface ProjectEntry {
  id: string;
  slug: string;
  title: string;
  acronym?: string;
  status: PublishStatus;
  projectStateLabel: string;
  summary: string;
  detailedDescription: string;
  objectives: string[];
  domainSlugs: string[];
  localities: string[];
  startDate?: string;
  endDate?: string;
  duration?: string;
  beneficiarySummary?: string;
  indicators: ProjectIndicator[];
  interventions: string[];
  donors: string[];
  partners: string[];
  heroImagePath?: string;
  heroImageAlt?: string;
  heroImageCaption?: string;
  galleryImages: {
    src: string;
    alt: string;
    caption: string;
    isIllustrative: boolean;
  }[];
  documents: ProjectDocument[];
}

export type NewsCategory =
  | "Actualité institutionnelle"
  | "Activité de terrain"
  | "Campagne"
  | "Événement"
  | "Publication"
  | "Annonce";

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  category: NewsCategory;
  status: PublishStatus;
  publishedAt?: string;
  createdAt?: string;
  updatedAt?: string;
  author?: string;
  authorId?: string;
  coverImagePath?: string;
  coverImageAlt?: string;
  excerpt: string;
  paragraphs: string[];
}

export type GalleryCategory =
  | "Activités de terrain"
  | "Projets"
  | "Formations"
  | "Rencontres"
  | "Sensibilisation"
  | "Événements"
  | "Illustrations documentaires";

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  src: string;
  width: number;
  height: number;
  altText: string;
  caption: string;
  credit: string;
  license: string;
  sourceUrl: string;
  isIllustrative: boolean;
}

export interface FeatureFlags {
  newsModuleEnabled: boolean;
  volunteerFormEnabled: boolean;
  donationsEnabled: boolean;
}

export interface PendingAdminItem {
  id: string;
  category: string;
  label: string;
  status: "Information à compléter" | "En attente de validation";
  details: string;
}

