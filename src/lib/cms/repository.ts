import {
  governanceMembers,
  organizationProfile,
  organizationTimeline,
  organizationValues,
} from "@/data/organization";
import { interventionDomains } from "@/data/domains";
import { projectsCatalog } from "@/data/projects";
import { donorsList, partnersList } from "@/data/partners";
import { galleryItems, newsArticles } from "@/data/media";
import { pendingAdminItems } from "@/data/admin-pending";
import {
  findDynamicNewsBySlug,
  listDynamicNews,
} from "@/lib/cms/news-store";
import type {
  GalleryItem,
  InterventionDomain,
  NewsArticle,
  PartnerEntity,
  ProjectEntry,
} from "@/types/cms";

export interface CmsProviderStatus {
  provider: "local" | "sanity" | "strapi";
  connected: boolean;
  label: string;
}

export function getCmsProviderStatus(): CmsProviderStatus {
  const raw = (process.env.CMS_PROVIDER || "local").toLowerCase();
  if (raw === "sanity" && process.env.SANITY_PROJECT_ID) {
    return {
      provider: "sanity",
      connected: false, // Connecteur Sanity prêt à être branché via @sanity/client
      label: "Sanity configuré (adaptateur prêt)",
    };
  }
  if (raw === "strapi" && process.env.STRAPI_URL) {
    return {
      provider: "strapi",
      connected: false,
      label: "Strapi configuré (adaptateur prêt)",
    };
  }
  return {
    provider: "local",
    connected: true,
    label: "Couche de données typée locale (prête pour Sanity / Strapi)",
  };
}

export const cmsRepository = {
  getOrganization: () => organizationProfile,
  getValues: () => organizationValues,
  getTimeline: () => organizationTimeline,
  getGovernance: () =>
    [...governanceMembers].sort((a, b) => a.order - b.order),

  getDomains: (): InterventionDomain[] => interventionDomains,
  getDomainBySlug: (slug: string): InterventionDomain | undefined =>
    interventionDomains.find((d) => d.slug === slug),

  getProjects: (options?: { includeDrafts?: boolean }): ProjectEntry[] => {
    if (options?.includeDrafts) return projectsCatalog;
    return projectsCatalog.filter((p) => p.status === "published");
  },
  getFeaturedProject: (): ProjectEntry | undefined =>
    projectsCatalog.find((p) => p.status === "published" && p.slug === "askai"),
  getProjectBySlug: (
    slug: string,
    options?: { includeDrafts?: boolean }
  ): ProjectEntry | undefined =>
    projectsCatalog.find(
      (p) =>
        p.slug === slug &&
        (options?.includeDrafts ? true : p.status === "published")
    ),

  getDonors: (): PartnerEntity[] => donorsList,
  getPartners: (): PartnerEntity[] => partnersList,

  getNewsArticles: (options?: { includeDrafts?: boolean }): NewsArticle[] => {
    const dynamicArticles = listDynamicNews(options);
    const staticFiltered = options?.includeDrafts
      ? newsArticles
      : newsArticles.filter((a) => a.status === "published");
    return [...dynamicArticles, ...staticFiltered];
  },
  getNewsBySlug: (slug: string): NewsArticle | undefined =>
    findDynamicNewsBySlug(slug) ||
    newsArticles.find((a) => a.slug === slug && a.status === "published"),

  getGalleryItems: (): GalleryItem[] => galleryItems,
  getPendingAdminItems: () => pendingAdminItems,
};

