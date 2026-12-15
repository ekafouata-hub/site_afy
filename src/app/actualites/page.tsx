import type { Metadata } from "next";
import { Breadcrumbs, SectionHeading } from "@/components/ui/EditorialPrimitives";
import { NewsExplorer } from "@/components/editorial/NewsExplorer";
import { cmsRepository } from "@/lib/cms/repository";
import { featureFlags } from "@/data/site-config";
import { buildBreadcrumbJsonLd } from "@/lib/seo/structured-data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Actualités et publications",
  description:
    "Espace éditorial d'Action For Youth Rights (AFY) : actualités institutionnelles, activités de terrain, campagnes et publications.",
  alternates: { canonical: "/actualites" },
};

export default async function NewsPage() {
  const articles = await cmsRepository.getNewsArticles();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Accueil", path: "/" },
    { name: "Actualités et publications", path: "/actualites" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-[var(--color-border-neutral)] bg-[var(--color-surface-warm)] py-14 md:py-20">
        <div className="container-institutional">
          <Breadcrumbs
            items={[
              { label: "Accueil", href: "/" },
              { label: "Actualités et publications" },
            ]}
          />
          <SectionHeading
            eyebrow="Espace éditorial"
            title="Actualités et publications."
            description="Suivez les prises de position, les campagnes de sensibilisation et les publications officielles d'Action For Youth Rights."
          />
        </div>
      </section>

      <section className="bg-[var(--color-surface-soft)]/50 py-[var(--section-py)]">
        <div className="container-institutional">
          <NewsExplorer
            articles={articles}
            moduleEnabled={articles.length > 0 || featureFlags.newsModuleEnabled}
          />
        </div>
      </section>
    </>
  );
}

