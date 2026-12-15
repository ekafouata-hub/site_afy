import { organizationProfile } from "@/data/organization";
import { SITE_URL } from "@/data/site-config";
import type { NewsArticle, ProjectEntry } from "@/types/cms";

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: organizationProfile.name,
    alternateName: organizationProfile.acronym,
    slogan: organizationProfile.motto,
    url: SITE_URL,
    foundingDate: organizationProfile.createdAtIso,
    description: organizationProfile.missionOfficial,
    email: organizationProfile.email,
    telephone: organizationProfile.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Quartier Sinangourou, maison KOGNONSA",
      addressLocality: "Parakou",
      addressCountry: "BJ",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: organizationProfile.phoneDisplay,
      email: organizationProfile.email,
      contactType: "customer support",
      areaServed: "BJ",
      availableLanguage: ["fr"],
    },
  };
}

export function buildBreadcrumbJsonLd(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildProjectJsonLd(project: ProjectEntry) {
  return {
    "@context": "https://schema.org",
    "@type": "Project",
    name: project.title,
    description: project.summary,
    url: `${SITE_URL}/projets/${project.slug}`,
    location: project.localities.map((loc) => ({
      "@type": "Place",
      name: `${loc}, Bénin`,
    })),
    funder: project.donors.map((d) => ({
      "@type": "Organization",
      name: d,
    })),
  };
}

export function buildArticleJsonLd(article: NewsArticle) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    author: article.author
      ? { "@type": "Person", name: article.author }
      : { "@type": "Organization", name: organizationProfile.name },
    publisher: {
      "@type": "Organization",
      name: organizationProfile.name,
    },
    mainEntityOfPage: `${SITE_URL}/actualites/${article.slug}`,
  };
}

