import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site-config";
import { cmsRepository } from "@/lib/cms/repository";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    "",
    "/a-propos",
    "/domaines",
    "/projets",
    "/actualites",
    "/partenaires",
    "/s-engager",
    "/galerie",
    "/contact",
    "/mentions-legales",
    "/politique-de-confidentialite",
  ];

  const projects = cmsRepository.getProjects({ includeDrafts: false });
  const articles = await cmsRepository.getNewsArticles({ includeDrafts: false });

  const now = new Date();

  return [
    ...staticRoutes.map((route) => ({
      url: `${SITE_URL}${route || "/"}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1.0 : 0.8,
    })),
    ...projects.map((p) => ({
      url: `${SITE_URL}/projets/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...articles.map((a) => ({
      url: `${SITE_URL}/actualites/${a.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}

