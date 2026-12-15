import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Calendar, MapPin } from "lucide-react";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { SectionHeading } from "@/components/ui/EditorialPrimitives";
import { organizationProfile } from "@/data/organization";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--color-border-neutral)] bg-[var(--color-surface-warm)]">
      {/* Lignes architecturales subtiles issues des couleurs du logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-full w-2/5 bg-gradient-to-l from-[var(--color-brand-violet-soft)]/70 via-[var(--color-brand-orange-soft)]/30 to-transparent"
      />

      <div className="container-institutional relative py-12 md:py-16 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Colonne éditoriale */}
          <div className="lg:col-span-6">
            <MotionReveal immediate yOffset={16}>
              <h1 className="text-display font-extrabold text-[var(--color-ink-charcoal)]">
                Les droits de chaque jeune sont essentiels à l&apos;avenir de
                notre société.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--color-ink-secondary)] md:text-lg">
                Nous œuvrons pour la promotion et la défense des droits des
                jeunes, des enfants et des femmes, en portant le plaidoyer
                auprès des États et des acteurs clés du développement durable.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/domaines"
                  className="afy-action-btn group inline-flex min-h-[50px] items-center gap-2.5 rounded-[var(--radius-pill)] bg-[var(--color-brand-orange)] px-7 py-3 font-display text-sm font-bold text-white hover:bg-[var(--color-brand-orange-hover)] md:text-base"
                >
                  <span>Découvrir nos actions</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/a-propos"
                  className="afy-action-btn inline-flex min-h-[50px] items-center gap-2 rounded-[var(--radius-pill)] border border-[var(--color-border-strong)] bg-[var(--color-surface-card)] px-7 py-3 font-display text-sm font-bold text-[var(--color-ink-charcoal)] hover:border-[var(--color-brand-violet)] hover:text-[var(--color-brand-violet)] md:text-base"
                >
                  <span>En savoir plus sur AFY</span>
                </Link>
              </div>

              {/* Repères institutionnels factuels */}
              <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-[var(--color-border-neutral)] pt-6 sm:grid-cols-3">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--color-ink-muted)]">
                    Création
                  </dt>
                  <dd className="mt-1 font-display text-base font-bold text-[var(--color-ink-charcoal)]">
                    {organizationProfile.createdAtDisplay}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--color-ink-muted)]">
                    Siège social
                  </dt>
                  <dd className="mt-1 flex items-center gap-1.5 font-display text-base font-bold text-[var(--color-ink-charcoal)]">
                    <MapPin
                      className="h-4 w-4 shrink-0 text-[var(--color-brand-orange-accessible)]"
                      aria-hidden="true"
                    />
                    <span>Parakou, Bénin</span>
                  </dd>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--color-ink-muted)]">
                    Devise officielle
                  </dt>
                  <dd className="mt-1 font-display text-base font-bold text-[var(--color-brand-violet)]">
                    « {organizationProfile.motto} »
                  </dd>
                </div>
              </dl>
            </MotionReveal>
          </div>

          {/* Composition photographique asymétrique avec vraies photos AFY */}
          <div className="lg:col-span-6">
            <MotionReveal immediate delay={0.1} yOffset={22}>
              <div className="relative pb-8 sm:pb-12">
                <figure className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-brand-violet-deep)] shadow-[var(--shadow-elevated)]">
                  <div className="relative aspect-[16/11] w-full">
                    <Image
                      src="/images/afy/activities/afy-03.jpeg"
                      alt="Panel de haut niveau sur les Résolutions 1325 et 2250 pour une paix inclusive portée par les femmes et les jeunes au Bénin"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[var(--color-brand-violet-deep)]/75 via-transparent to-transparent"
                    />
                  </div>
                  <figcaption className="bg-[var(--color-brand-violet-deep)] px-5 py-3.5 text-sm text-[var(--color-ink-on-dark-muted)]">
                    Plaidoyer national — Panel « De la Résolution 1325 à la
                    2250 » pour une paix inclusive au Bénin.
                  </figcaption>
                </figure>

                {/* Vignette secondaire superposée (terrain Karimama) */}
                <div className="mt-4 flex flex-col gap-4 sm:mt-0 sm:flex-row sm:items-end sm:justify-between">
                  <div className="sm:absolute sm:-bottom-2 sm:left-5 sm:w-56 overflow-hidden rounded-[var(--radius-card)] border-2 border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] shadow-[var(--shadow-elevated)]">
                    <div className="relative aspect-[16/10] w-full">
                      <Image
                        src="/images/afy/activities/afy-16.jpeg"
                        alt="Mobilisation communautaire à Karimama dans le cadre du projet ASKAÏ"
                        fill
                        sizes="240px"
                        className="object-cover"
                      />
                    </div>
                    <p className="px-3 py-2 text-xs font-bold text-[var(--color-brand-violet)]">
                      Action de terrain — Projet ASKAÏ, Karimama
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-2.5 self-end rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] px-4 py-2.5 shadow-[var(--shadow-subtle)] sm:ml-auto">
                    <Award
                      className="h-5 w-5 shrink-0 text-[var(--color-brand-orange)]"
                      aria-hidden="true"
                    />
                    <div className="text-xs leading-snug">
                      <p className="font-display font-bold text-[var(--color-ink-charcoal)]">
                        Certificat d&apos;Honneur
                      </p>
                      <p className="text-[var(--color-ink-muted)]">
                        Salon des OSC 2025 (1325 &amp; 2250)
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </MotionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PresentationSection() {
  return (
    <section className="border-b border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] py-[var(--section-py)]">
      <div className="container-institutional">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Duo photographique officiel AFY */}
          <div className="lg:col-span-5">
            <MotionReveal>
              <div aria-hidden="true" className="mb-4 flex items-center gap-2">
                <span className="h-1.5 w-16 rounded-full bg-[var(--color-brand-violet)]" />
                <span className="h-1.5 w-8 rounded-full bg-[var(--color-brand-orange)]" />
              </div>
              <div className="grid grid-cols-12 gap-4">
                <figure className="col-span-7 overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-soft)] shadow-[var(--shadow-subtle)]">
                  <div className="relative aspect-[4/5] w-full">
                    <Image
                      src="/images/afy/activities/afy-05.jpeg"
                      alt="6 ans d'engagement, d'action et d'espoir d'AFY depuis le 20 novembre 2020"
                      fill
                      sizes="(max-width: 1024px) 60vw, 28vw"
                      className="object-cover"
                    />
                  </div>
                </figure>
                <figure className="col-span-5 flex flex-col justify-between overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-warm)] shadow-[var(--shadow-subtle)]">
                  <div className="relative aspect-square w-full">
                    <Image
                      src="/images/afy/activities/afy-13.jpeg"
                      alt="Remise du Certificat d'Honneur à Action For Youth Rights lors du Salon des OSC 2025"
                      fill
                      sizes="(max-width: 1024px) 40vw, 20vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="p-3 text-xs leading-snug text-[var(--color-ink-secondary)]">
                    <strong className="block font-display text-[var(--color-brand-violet-deep)]">
                      Salon des OSC 2025
                    </strong>
                    Certificat d&apos;Honneur décerné à AFY (Résolutions 1325 &amp;
                    2250).
                  </figcaption>
                </figure>
              </div>
            </MotionReveal>
          </div>

          {/* Texte institutionnel */}
          <div className="lg:col-span-7 lg:pl-4">
            <MotionReveal delay={0.08}>
              <SectionHeading
                eyebrow="Présentation institutionnelle"
                title="Porter la voix de celles et ceux dont les droits doivent être entendus."
              />

              <div className="reading-measure mt-6 space-y-4 text-base leading-relaxed text-[var(--color-ink-secondary)] md:text-[1.0625rem]">
                {organizationProfile.historyParagraphs.map((para, index) => (
                  <p key={index}>{para}</p>
                ))}
                <p>{organizationProfile.missionOfficial}</p>
              </div>

              <div className="mt-7 flex flex-wrap gap-2.5">
                {organizationProfile.legalNature.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-warm)] px-4 py-1.5 text-sm font-semibold text-[var(--color-ink-charcoal)]"
                  >
                    <Calendar
                      className="h-3.5 w-3.5 text-[var(--color-brand-orange-accessible)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </span>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  href="/a-propos"
                  className="afy-action-btn group inline-flex min-h-[46px] items-center gap-2.5 rounded-[var(--radius-pill)] bg-[var(--color-brand-violet-deep)] px-6 py-2.5 font-display text-sm font-bold text-white hover:bg-[var(--color-brand-violet)]"
                >
                  <span>Découvrir l&apos;histoire et la gouvernance d&apos;AFY</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </MotionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
