import type { Metadata } from "next";
import { Breadcrumbs, SectionHeading } from "@/components/ui/EditorialPrimitives";
import { GalleryExplorer } from "@/components/editorial/GalleryExplorer";
import { cmsRepository } from "@/lib/cms/repository";
import { buildBreadcrumbJsonLd } from "@/lib/seo/structured-data";

export const metadata: Metadata = {
  title: "Galerie officielle — 18 photographies d'actions d'AFY",
  description:
    "Découvrez les 18 photographies officielles des activités de terrain, forums de plaidoyer, sensibilisations et projets d'Action For Youth Rights (AFY).",
  alternates: { canonical: "/galerie" },
};

export default function GalleryPage() {
  const items = cmsRepository.getGalleryItems();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Accueil", path: "/" },
    { name: "Galerie", path: "/galerie" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-[var(--color-border-neutral)] bg-[var(--color-brand-violet-deep)] py-14 text-white md:py-20">
        <div className="container-institutional">
          <Breadcrumbs
            tone="dark"
            items={[{ label: "Accueil", href: "/" }, { label: "Galerie" }]}
          />
          <SectionHeading
            tone="dark"
            eyebrow="Médiathèque institutionnelle"
            title="Nos actions en images."
            description="Retrouvez l'ensemble des photographies de terrain, ateliers communautaires, rencontres institutionnelles et campagnes portées par Action For Youth Rights."
          />
        </div>
      </section>

      <section className="bg-[var(--color-surface-soft)]/60 py-[var(--section-py)]">
        <div className="container-institutional">
          <GalleryExplorer items={items} />
        </div>
      </section>
    </>
  );
}
