import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, HeartHandshake, ShieldCheck } from "lucide-react";
import { Breadcrumbs, SectionHeading } from "@/components/ui/EditorialPrimitives";
import { VolunteerForm } from "@/components/forms/VolunteerForm";
import { cmsRepository } from "@/lib/cms/repository";
import { featureFlags } from "@/data/site-config";
import { buildBreadcrumbJsonLd } from "@/lib/seo/structured-data";

export const metadata: Metadata = {
  title: "S'engager avec AFY — Bénévolat et soutien",
  description:
    "Participez aux actions d'Action For Youth Rights (AFY) : devenez bénévole, proposez un partenariat ou soutenez les initiatives en faveur des droits des jeunes.",
  alternates: { canonical: "/s-engager" },
};

export default function EngagePage() {
  const domains = cmsRepository.getDomains();
  const org = cmsRepository.getOrganization();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Accueil", path: "/" },
    { name: "S'engager", path: "/s-engager" },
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
            items={[{ label: "Accueil", href: "/" }, { label: "S'engager" }]}
          />
          <SectionHeading
            eyebrow="Participation citoyenne et solidarité"
            title="Le changement durable se construit ensemble."
            description="Le volontariat figure parmi les cinq valeurs officielles d'AFY. Découvrez les modalités pour rejoindre ou soutenir l'action de l'organisation."
          />
        </div>
      </section>

      {/* Devenir bénévole (module désactivable) */}
      <section
        id="benevolat"
        className="border-b border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] py-[var(--section-py)]"
      >
        <div className="container-institutional">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Volontariat"
                title="Proposer son bénévolat auprès d'AFY."
                description="Jeunes engagés, professionnels, étudiants ou membres de la société civile : mettez vos compétences au service de la défense des droits et de la cohésion sociale."
              />
            </div>

            <div className="lg:col-span-7">
              {featureFlags.volunteerFormEnabled ? (
                <div className="rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-warm)] p-6 md:p-8">
                  <h3 className="font-display text-xl font-bold text-[var(--color-ink-charcoal)]">
                    Formulaire d&apos;engagement bénévole
                  </h3>
                  <p className="mt-1.5 mb-6 text-sm text-[var(--color-ink-muted)]">
                    Module activable depuis la configuration du site.
                  </p>
                  <VolunteerForm domainTitles={domains.map((d) => d.title)} />
                </div>
              ) : (
                <div className="rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-warm)] p-7">
                  <h3 className="font-display text-lg font-bold text-[var(--color-ink-charcoal)]">
                    Candidatures bénévoles par prise de contact directe
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                    Les modalités d&apos;inscription directe au bénévolat sont
                    actuellement gérées sur demande. Merci de contacter
                    l&apos;équipe d&apos;AFY via la page Contact.
                  </p>
                  <div className="mt-5">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] bg-[var(--color-brand-orange)] px-5 py-2.5 font-display text-sm font-semibold text-white"
                    >
                      <span>Contacter AFY</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Faire un don — Sans données inventées ni fausse passerelle */}
      <section
        id="soutenir"
        className="bg-[var(--color-surface-soft)]/70 py-[var(--section-py)]"
      >
        <div className="container-institutional">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] p-7 md:p-9 lg:col-span-7">
              <div className="flex items-center gap-2.5 text-[var(--color-brand-violet)]">
                <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                <span className="eyebrow-label">Soutien financier et dons</span>
              </div>
              <h2 className="text-h3 mt-3 font-bold text-[var(--color-ink-charcoal)]">
                Soutenir les initiatives d&apos;Action For Youth Rights.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                Conformément aux exigences de transparence financière
                d&apos;AFY, aucune collecte en ligne automatisée n&apos;est
                activée avant la validation officielle des modalités bancaires
                et des prestataires de paiement agréés par l&apos;organisation.
              </p>
              <div className="mt-5 flex items-start gap-3 rounded-[var(--radius-control)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-warm)] p-4 text-xs leading-relaxed text-[var(--color-ink-muted)]">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brand-orange-accessible)]"
                  aria-hidden="true"
                />
                <p>
                  Pour toute intention de don, de subvention ou de mécénat,
                  veuillez contacter directement la direction d&apos;AFY à{" "}
                  <a
                    href={`mailto:${org.email}`}
                    className="font-semibold text-[var(--color-brand-violet)] underline"
                  >
                    {org.email}
                  </a>{" "}
                  ou par téléphone au{" "}
                  <a
                    href={org.phoneHref}
                    className="font-semibold text-[var(--color-ink-charcoal)]"
                  >
                    {org.phoneDisplay}
                  </a>
                  .
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-brand-violet-deep)] p-7 text-white md:p-9 lg:col-span-5">
              <div>
                <p className="eyebrow-label text-[var(--color-brand-orange-on-dark)]">
                  Partenariat institutionnel
                </p>
                <h2 className="text-h3 mt-3 font-bold text-white">
                  Vous représentez une institution ou un bailleur ?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-on-dark-muted)]">
                  Accédez à l&apos;espace dédié aux partenariats techniques et
                  financiers pour soumettre directement votre proposition.
                </p>
              </div>
              <div className="mt-6">
                <Link
                  href="/partenaires#proposer-partenariat"
                  className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] bg-[var(--color-brand-orange)] px-5 py-2.5 font-display text-sm font-semibold text-white hover:bg-[var(--color-brand-orange-hover)]"
                >
                  <span>Proposer un partenariat</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

