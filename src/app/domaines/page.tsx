import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs, SectionHeading } from "@/components/ui/EditorialPrimitives";
import { DomainsPageClient } from "@/components/editorial/DomainsPageClient";
import { cmsRepository } from "@/lib/cms/repository";
import { buildBreadcrumbJsonLd } from "@/lib/seo/structured-data";

export const metadata: Metadata = {
  title: "Nos actions — Les 11 domaines d'intervention d'AFY",
  description:
    "Les onze domaines d'intervention d'Action For Youth Rights (AFY) : paix et sécurité, droits des enfants et des jeunes, participation citoyenne, égalité et résilience.",
  alternates: { canonical: "/domaines" },
};

export default function DomainsPage() {
  const domains = cmsRepository.getDomains();
  const projects = cmsRepository.getProjects();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Accueil", path: "/" },
    { name: "Nos actions", path: "/domaines" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Introduction éditoriale */}
      <section className="border-b border-[var(--color-border-neutral)] bg-[var(--color-brand-violet-deep)] py-14 text-white md:py-20">
        <div className="container-institutional">
          <Breadcrumbs
            tone="dark"
            items={[{ label: "Accueil", href: "/" }, { label: "Nos actions" }]}
          />
          <div className="max-w-3xl">
            <p className="eyebrow-label text-[var(--color-brand-orange-on-dark)]">
              Mandat et axes thématiques
            </p>
            <h1 className="text-h1 mt-3 font-extrabold text-white">
              Onze domaines d&apos;intervention au service des droits humains et
              du développement durable.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[var(--color-ink-on-dark-muted)] md:text-lg">
              Chaque axe reflète les champs d&apos;action retenus par Action For
              Youth Rights pour accompagner les jeunes, les enfants et les
              femmes, et renforcer le plaidoyer auprès des décideurs publics.
            </p>
          </div>
        </div>
      </section>

      {/* Matrice interactive + Scène détaillée + Bandeau défilant */}
      <DomainsPageClient domains={domains} projects={projects} />

      {/* CTA vers Projets et Contact */}
      <section className="border-t border-[var(--color-border-neutral)] bg-[var(--color-surface-soft)] py-14">
        <div className="container-institutional flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <SectionHeading
            eyebrow="Passer à l'action"
            title="Découvrir nos interventions sur le terrain ou proposer une collaboration."
          />
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              href="/projets"
              className="afy-action-btn inline-flex items-center gap-2 rounded-[var(--radius-pill)] bg-[var(--color-brand-violet-deep)] px-5 py-2.5 font-display text-sm font-bold text-white hover:bg-[var(--color-brand-violet)]"
            >
              <span>Voir nos projets</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="afy-action-btn inline-flex items-center rounded-[var(--radius-pill)] bg-[var(--color-brand-orange)] px-5 py-2.5 font-display text-sm font-bold text-white hover:bg-[var(--color-brand-orange-hover)]"
            >
              Contacter AFY
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
