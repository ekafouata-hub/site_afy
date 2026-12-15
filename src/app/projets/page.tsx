import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs, SectionHeading } from "@/components/ui/EditorialPrimitives";
import { FeaturedProjectShowcase } from "@/components/sections/FeaturedProjectShowcase";
import { cmsRepository } from "@/lib/cms/repository";
import { buildBreadcrumbJsonLd } from "@/lib/seo/structured-data";

export const metadata: Metadata = {
  title: "Nos projets — Programmes d'AFY au Bénin",
  description:
    "Catalogue officiel des projets portés par Action For Youth Rights (AFY), incluant le projet ASKAÏ à Karimama, Birni-Lafia et Bogo-Bogo.",
  alternates: { canonical: "/projets" },
};

export default function ProjectsPage() {
  const projects = cmsRepository.getProjects({ includeDrafts: false });

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Accueil", path: "/" },
    { name: "Nos projets", path: "/projets" },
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
            items={[{ label: "Accueil", href: "/" }, { label: "Nos projets" }]}
          />
          <SectionHeading
            eyebrow="Catalogue des projets"
            title="Des interventions structurées au service des communautés."
            description="Retrouvez ici les projets officiellement documentés et publiés par Action For Youth Rights. Les fiches de nouveaux programmes sont ajoutées au fur et à mesure de leur validation institutionnelle."
          />
        </div>
      </section>

      {projects.map((project) => (
        <FeaturedProjectShowcase key={project.id} project={project} />
      ))}

      <section className="bg-[var(--color-surface-soft)] py-14">
        <div className="container-institutional">
          <div className="rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] p-7 shadow-xs md:p-9">
            <h2 className="font-display text-xl font-bold text-[var(--color-ink-charcoal)]">
              Proposer un partenariat autour d&apos;un programme
            </h2>
            <p className="mt-2.5 max-w-2xl text-base leading-relaxed text-[var(--color-ink-muted)]">
              Vous représentez un bailleur, une collectivité ou une organisation
              souhaitant collaborer avec Action For Youth Rights sur des
              initiatives dédiées aux jeunes, aux enfants ou aux femmes ?
            </p>
            <div className="mt-5">
              <Link
                href="/partenaires#proposer-partenariat"
                className="afy-action-btn inline-flex items-center gap-2 rounded-[var(--radius-pill)] bg-[var(--color-brand-orange)] px-6 py-3 font-display text-sm font-bold text-white hover:bg-[var(--color-brand-orange-hover)]"
              >
                <span>Soumettre une proposition de partenariat</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
