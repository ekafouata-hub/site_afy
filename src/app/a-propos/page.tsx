import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { Breadcrumbs, SectionHeading } from "@/components/ui/EditorialPrimitives";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { cmsRepository } from "@/lib/cms/repository";
import { buildBreadcrumbJsonLd } from "@/lib/seo/structured-data";

export const metadata: Metadata = {
  title: "À propos d'AFY — Histoire, mission, valeurs et gouvernance",
  description:
    "Découvrez Action For Youth Rights (AFY) : ONG béninoise créée le 20 novembre 2020 à Parakou pour défendre les droits des jeunes, des enfants et des femmes.",
  alternates: { canonical: "/a-propos" },
};

export default function AboutPage() {
  const org = cmsRepository.getOrganization();
  const values = cmsRepository.getValues();
  const timeline = cmsRepository.getTimeline();
  const governance = cmsRepository.getGovernance();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Accueil", path: "/" },
    { name: "À propos", path: "/a-propos" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Hero éditorial */}
      <section className="border-b border-[var(--color-border-neutral)] bg-[var(--color-brand-violet-deep)] py-16 text-white md:py-20">
        <div className="container-institutional">
          <Breadcrumbs
            tone="dark"
            items={[{ label: "Accueil", href: "/" }, { label: "À propos" }]}
          />
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="eyebrow-label text-[var(--color-brand-orange-on-dark)]">
                Identité institutionnelle
              </p>
              <h1 className="text-h1 mt-3 font-extrabold text-white">
                {org.fullName} : porter le plaidoyer pour chaque jeune, enfant
                et femme.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--color-ink-on-dark-muted)] md:text-lg">
                Fondée le {org.createdAtDisplay} à Parakou, AFY est une ONG
                béninoise de jeunesse, à but non lucratif, apolitique et laïque,
                engagée pour la dignité humaine et le développement durable.
              </p>
            </div>
            <div className="lg:col-span-4">
              <div className="rounded-[var(--radius-card)] border border-[var(--color-border-on-dark)] bg-white/5 p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-brand-orange-on-dark)]">
                  Devise officielle
                </p>
                <p className="mt-2 font-editorial text-2xl italic text-white">
                  « {org.motto} »
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Présentation générale & Contexte de création */}
      <section className="border-b border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] py-[var(--section-py)]">
        <div className="container-institutional">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <MotionReveal>
                <SectionHeading
                  eyebrow="Histoire et contexte de création"
                  title="Une réponse structurée aux défis rencontrés par la jeunesse et les femmes."
                />
                <div className="reading-measure mt-6 space-y-4 text-base leading-relaxed text-[var(--color-ink-secondary)]">
                  {org.historyParagraphs.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-8 rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-warm)] p-6">
                  <h3 className="font-display text-base font-bold text-[var(--color-ink-charcoal)]">
                    Enjeux à l&apos;origine de l&apos;engagement d&apos;AFY
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {org.foundingContextReasons.map((reason) => (
                      <li
                        key={reason}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[var(--color-ink-secondary)]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brand-orange-accessible)]"
                          aria-hidden="true"
                        />
                        <span>{reason}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </MotionReveal>
            </div>

            <div className="lg:col-span-5">
              <MotionReveal delay={0.08}>
                <figure className="overflow-hidden rounded-[var(--radius-editorial)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-soft)]">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src="/images/afy/activities/afy-13.jpeg"
                      alt="Remise du Certificat d'Honneur à Action For Youth Rights lors du Salon des OSC 2025"
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="border-t border-[var(--color-border-neutral)] px-4 py-3 text-sm text-[var(--color-ink-muted)]">
                    Salon des OSC 2025 — Remise du Certificat d&apos;Honneur à
                    Action For Youth Rights (Résolutions 1325 &amp; 2250).
                  </figcaption>
                </figure>

                {/* Cadre juridique & conformité */}
                <div className="mt-6 rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-warm)] p-6">
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck
                      className="h-5 w-5 text-[var(--color-brand-violet)]"
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-base font-bold text-[var(--color-ink-charcoal)]">
                      Statut et conformité associative
                    </h3>
                  </div>
                  <dl className="mt-4 space-y-3 text-sm">
                    <div>
                      <dt className="text-xs text-[var(--color-ink-muted)]">
                        Nature juridique
                      </dt>
                      <dd className="mt-0.5 font-medium text-[var(--color-ink-charcoal)]">
                        {org.legalNature.join(" · ")}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[var(--color-ink-muted)]">
                        Mise en conformité actuelle
                      </dt>
                      <dd className="mt-0.5 font-medium text-[var(--color-ink-charcoal)]">
                        {org.registrationCurrent}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[var(--color-ink-muted)]">
                        Enregistrement initial
                      </dt>
                      <dd className="mt-0.5 font-medium text-[var(--color-ink-charcoal)]">
                        {org.registrationFormer}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[var(--color-ink-muted)]">
                        Siège social
                      </dt>
                      <dd className="mt-0.5 font-medium text-[var(--color-ink-charcoal)]">
                        {org.headquarters}
                      </dd>
                    </div>
                  </dl>
                </div>
              </MotionReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="border-b border-[var(--color-border-neutral)] bg-[var(--color-surface-warm)] py-[var(--section-py)]">
        <div className="container-institutional">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] p-7 md:p-9">
              <p className="eyebrow-label text-[var(--color-brand-orange-accessible)]">
                Mission officielle
              </p>
              <p className="mt-4 font-display text-xl font-bold leading-snug text-[var(--color-ink-charcoal)]">
                {org.missionOfficial}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                {org.missionExtended}
              </p>
            </div>

            <div className="rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-brand-violet-deep)] p-7 text-white md:p-9">
              <p className="eyebrow-label text-[var(--color-brand-orange-on-dark)]">
                Vision officielle
              </p>
              <blockquote className="mt-4 font-editorial text-2xl italic leading-snug text-white md:text-3xl">
                « {org.visionOfficial} »
              </blockquote>
            </div>
          </div>

          {/* 5 Valeurs */}
          <div className="mt-12">
            <h2 className="text-h3 font-bold text-[var(--color-ink-charcoal)]">
              Nos cinq valeurs fondamentales
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {values.map((v, i) => (
                <div
                  key={v.id}
                  className="rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] p-5"
                >
                  <span className="font-display text-xs font-bold text-[var(--color-brand-violet)]">
                    0{i + 1}
                  </span>
                  <h3 className="mt-1.5 font-display text-base font-bold text-[var(--color-ink-charcoal)]">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                    {v.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Chronologie (uniquement jalons confirmés) */}
      <section className="border-b border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] py-[var(--section-py)]">
        <div className="container-institutional">
          <SectionHeading
            eyebrow="Repères chronologiques"
            title="Jalons institutionnels confirmés."
            description="Les dates présentées ci-dessous correspondent exclusivement aux actes constitutifs et administratifs vérifiés d'Action For Youth Rights."
          />

          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {timeline.map((item) => (
              <li
                key={item.dateLabel}
                className="rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-warm)] p-6"
              >
                <p className="font-display text-xs font-bold uppercase tracking-wider text-[var(--color-brand-orange-accessible)]">
                  {item.dateLabel}
                </p>
                <h3 className="mt-2 font-display text-lg font-bold text-[var(--color-ink-charcoal)]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Gouvernance & Équipe */}
      <section
        id="gouvernance"
        className="border-b border-[var(--color-border-neutral)] bg-[var(--color-surface-warm)] py-[var(--section-py)]"
      >
        <div className="container-institutional">
          <SectionHeading
            eyebrow="Gouvernance et équipe"
            title="Organes dirigeants et direction exécutive."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {governance.map((member) => (
              <article
                key={member.id}
                className={`flex flex-col justify-between rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] p-6 ${
                  member.bio ? "md:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <div>
                  <div className="flex items-center gap-4">
                    {member.photoPath && (
                      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border-neutral)]">
                        <Image
                          src={member.photoPath}
                          alt={member.photoAlt || member.name}
                          fill
                          sizes="80px"
                          className="object-cover object-top"
                        />
                      </div>
                    )}
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-brand-orange-accessible)]">
                        {member.role}
                      </p>
                      <h3 className="mt-1.5 font-display text-xl font-bold text-[var(--color-ink-charcoal)]">
                        {member.name}
                      </h3>
                    </div>
                  </div>
                  {member.bio && (
                    <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-secondary)]">
                      {member.bio}
                    </p>
                  )}
                </div>

                {member.competencies && member.competencies.length > 0 && (
                  <ul className="mt-5 flex flex-wrap gap-2 border-t border-[var(--color-border-neutral)] pt-4">
                    {member.competencies.map((comp) => (
                      <li
                        key={comp}
                        className="rounded-[var(--radius-editorial)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-warm)] px-3 py-1 text-xs font-medium text-[var(--color-ink-charcoal)]"
                      >
                        {comp}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Contact */}
      <section className="bg-[var(--color-surface-card)] py-14">
        <div className="container-institutional flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-h3 font-bold text-[var(--color-ink-charcoal)]">
              Vous souhaitez échanger avec la direction d&apos;AFY ?
            </h2>
            <p className="mt-1.5 text-sm text-[var(--color-ink-muted)]">
              Contactez notre équipe à Parakou ou proposez une collaboration
              institutionnelle.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] bg-[var(--color-brand-orange)] px-5 py-2.5 font-display text-sm font-semibold text-white hover:bg-[var(--color-brand-orange-hover)]"
            >
              <span>Contacter AFY</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/projets"
              className="inline-flex items-center rounded-[var(--radius-pill)] border border-[var(--color-border-strong)] px-5 py-2.5 font-display text-sm font-semibold text-[var(--color-ink-charcoal)] hover:bg-[var(--color-surface-soft)]"
            >
              Consulter nos projets
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

