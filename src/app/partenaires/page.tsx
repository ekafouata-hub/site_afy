import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Building2, Handshake } from "lucide-react";
import { Breadcrumbs, SectionHeading } from "@/components/ui/EditorialPrimitives";
import { PartnersMarquee } from "@/components/sections/PartnersMarquee";
import { PartnerForm } from "@/components/forms/PartnerForm";
import { cmsRepository } from "@/lib/cms/repository";
import { buildBreadcrumbJsonLd } from "@/lib/seo/structured-data";

export const metadata: Metadata = {
  title: "Nos partenaires et bailleurs",
  description:
    "Bailleurs et partenaires institutionnels d'Action For Youth Rights (AFY). Proposez une collaboration ou un partenariat.",
  alternates: { canonical: "/partenaires" },
};

export default function PartnersPage() {
  const donors = cmsRepository.getDonors();
  const partners = cmsRepository.getPartners();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Accueil", path: "/" },
    { name: "Nos partenaires", path: "/partenaires" },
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
              { label: "Nos partenaires" },
            ]}
          />
          <SectionHeading
            eyebrow="Collaboration et alliances"
            title="Bailleurs et partenaires institutionnels."
            description="Action For Youth Rights inscrit son action dans une dynamique de coopération avec les institutions publiques, les organisations internationales, les bailleurs et les réseaux de la société civile."
          />
        </div>
      </section>

      {/* Bandeau défilant dynamique Bailleurs & Partenaires */}
      <PartnersMarquee donors={donors} partners={partners} />

      {/* Répertoire détaillé avec logos non déformés */}
      <section className="border-b border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] py-[var(--section-py)]">
        <div className="container-institutional space-y-14">
          <div>
            <div className="flex items-center gap-2.5">
              <Building2
                className="h-5 w-5 text-[var(--color-brand-orange-accessible)]"
                aria-hidden="true"
              />
              <h2 className="text-h3 font-bold text-[var(--color-ink-charcoal)]">
                Nos Bailleurs
              </h2>
            </div>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {donors.map((d) => (
                <article
                  key={d.id}
                  className="flex flex-col justify-between rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-warm)] p-6 shadow-xs"
                >
                  <div>
                    {d.logoPath && (
                      <div className="relative mb-4 flex h-20 w-full items-center justify-center rounded-[var(--radius-control)] border border-[var(--color-border-neutral)] bg-white p-3">
                        <Image
                          src={d.logoPath}
                          alt={`Logo officiel : ${d.name}`}
                          fill
                          sizes="240px"
                          className="object-contain p-2"
                        />
                      </div>
                    )}
                    <h3 className="font-display text-lg font-bold text-[var(--color-ink-charcoal)]">
                      {d.name}
                    </h3>
                    {d.contextNote && (
                      <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                        {d.contextNote}
                      </p>
                    )}
                  </div>
                  {d.linkedProjectSlugs?.includes("askai") && (
                    <Link
                      href="/projets/askai"
                      className="mt-4 inline-block text-sm font-bold text-[var(--color-brand-violet)] hover:underline"
                    >
                      Voir le projet ASKAÏ →
                    </Link>
                  )}
                </article>
              ))}
            </div>
          </div>

          <div className="border-t border-[var(--color-border-neutral)] pt-14">
            <div className="flex items-center gap-2.5">
              <Handshake
                className="h-5 w-5 text-[var(--color-brand-violet)]"
                aria-hidden="true"
              />
              <h2 className="text-h3 font-bold text-[var(--color-ink-charcoal)]">
                Nos Partenaires
              </h2>
            </div>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {partners.map((p) => (
                <article
                  key={p.id}
                  className="flex flex-col justify-between rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-warm)] p-6 shadow-xs"
                >
                  <div>
                    {p.logoPath && (
                      <div className="relative mb-4 flex h-20 w-full items-center justify-center rounded-[var(--radius-control)] border border-[var(--color-border-neutral)] bg-white p-3">
                        <Image
                          src={p.logoPath}
                          alt={`Logo officiel : ${p.name}`}
                          fill
                          sizes="240px"
                          className="object-contain p-2"
                        />
                      </div>
                    )}
                    <h3 className="font-display text-lg font-bold text-[var(--color-ink-charcoal)]">
                      {p.name}
                    </h3>
                    {p.contextNote && (
                      <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                        {p.contextNote}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Appel à partenariat & Formulaire */}
      <section
        id="proposer-partenariat"
        className="scroll-mt-24 bg-[var(--color-surface-soft)]/70 py-[var(--section-py)]"
      >
        <div className="container-institutional">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Appel à partenariat"
                title="Devenir partenaire d'Action For Youth Rights."
                description="Vous souhaitez co-construire un programme, appuyer une initiative de terrain ou renforcer le plaidoyer en faveur des droits des jeunes, des enfants et des femmes ?"
              />
              <div className="mt-6 rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] p-6 text-base leading-relaxed text-[var(--color-ink-muted)]">
                Toutes les propositions sont étudiées par la direction exécutive
                et les organes compétents d&apos;AFY selon nos valeurs de
                transparence, d&apos;égalité et d&apos;indépendance apolitique.
              </div>
            </div>

            <div className="rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] p-6 shadow-[var(--shadow-subtle)] md:p-8 lg:col-span-7">
              <h3 className="font-display text-xl font-bold text-[var(--color-ink-charcoal)]">
                Formulaire « Devenir partenaire »
              </h3>
              <p className="mt-1.5 mb-6 text-sm text-[var(--color-ink-muted)]">
                Les champs marqués d&apos;un astérisque (*) sont obligatoires.
              </p>
              <PartnerForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
