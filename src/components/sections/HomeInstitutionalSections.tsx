import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Handshake, Mail } from "lucide-react";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { SectionHeading } from "@/components/ui/EditorialPrimitives";
import {
  organizationProfile,
  organizationValues,
} from "@/data/organization";
import type { GovernanceMember, NewsArticle } from "@/types/cms";

export function ApproachSection() {
  return (
    <section className="border-b border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] py-[var(--section-py)]">
      <div className="container-institutional">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <MotionReveal>
              <SectionHeading
                eyebrow="Dimensions de notre mission"
                title="Une logique d'action ancrée dans le plaidoyer et le terrain."
                description="Ces cinq dimensions traduisent l'orientation statutaire d'Action For Youth Rights en faveur du respect des engagements pris envers les jeunes, les enfants et les femmes."
              />

              <figure className="mt-8 overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-soft)] shadow-[var(--shadow-subtle)]">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/afy/activities/afy-09.jpeg"
                    alt="Rencontre institutionnelle réunissant autorités, partenaires diplomatiques et l'Institut National de la Femme"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="border-t border-[var(--color-border-neutral)] px-5 py-3 text-sm text-[var(--color-ink-muted)]">
                  Plaidoyer institutionnel — Rencontre de haut niveau avec les
                  autorités et partenaires nationaux.
                </figcaption>
              </figure>
            </MotionReveal>
          </div>

          <div className="lg:col-span-7">
            <ol className="divide-y divide-[var(--color-border-neutral)] border-y border-[var(--color-border-neutral)]">
              {organizationProfile.actionDimensions.map((step, idx) => (
                <MotionReveal key={step.index} delay={idx * 0.05}>
                  <li className="flex gap-5 py-6">
                    <span className="font-display text-base font-extrabold text-[var(--color-brand-orange-accessible)]">
                      {step.index}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[var(--color-ink-charcoal)] md:text-xl">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-base leading-relaxed text-[var(--color-ink-secondary)]">
                        {step.description}
                      </p>
                    </div>
                  </li>
                </MotionReveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

export function VisionValuesSection() {
  return (
    <section className="border-b border-[var(--color-border-neutral)] bg-[var(--color-surface-soft)]/80 py-[var(--section-py)]">
      <div className="container-institutional">
        <MotionReveal>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow-label text-[var(--color-brand-orange-accessible)]">
                Vision et valeurs
              </p>
              <h2 className="text-h2 mt-3 font-extrabold text-[var(--color-ink-charcoal)]">
                Une Afrique où chaque engagement envers les droits humains devient
                une réalité.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <blockquote className="border-l-3 border-[var(--color-brand-violet)] pl-5 font-editorial text-2xl italic leading-snug text-[var(--color-brand-violet-deep)] md:text-[1.75rem]">
                « {organizationProfile.visionOfficial} »
              </blockquote>
            </div>
          </div>
        </MotionReveal>

        {/* Exactement les 5 valeurs officielles */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {organizationValues.map((val, idx) => (
            <MotionReveal key={val.id} delay={idx * 0.05}>
              <article className="flex h-full flex-col justify-between rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[var(--color-brand-violet)] hover:shadow-[var(--shadow-subtle)]">
                <div>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-brand-violet-soft)] font-display text-xs font-extrabold text-[var(--color-brand-violet)]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-[var(--color-ink-charcoal)]">
                    {val.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-ink-muted)] md:text-[0.95rem]">
                    {val.description}
                  </p>
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function getInitials(name: string): string {
  const words = name
    .replace(/['’]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1 && !/^\d/.test(w));
  if (words.length === 0) return "AF";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase();
}

export function GovernanceSection({
  members,
}: {
  members: GovernanceMember[];
}) {
  const boardMembers = members.filter((m) => !m.bio);
  const executiveDirector = members.find((m) => Boolean(m.bio));

  return (
    <section className="border-b border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] py-[var(--section-py)]">
      <div className="container-institutional">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Gouvernance et équipe"
            title="Une direction engagée et structurée."
            description="La gouvernance d'Action For Youth Rights repose sur un bureau associatif et une direction exécutive dédiée à la conduite des programmes."
          />
          <Link
            href="/a-propos#gouvernance"
            className="afy-action-btn inline-flex shrink-0 items-center gap-2 self-start rounded-[var(--radius-pill)] border border-[var(--color-brand-violet)] px-5 py-2.5 font-display text-sm font-bold text-[var(--color-brand-violet)] hover:bg-[var(--color-brand-violet)] hover:text-white md:self-auto"
          >
            <span>Voir la gouvernance complète</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Profil du Directeur exécutif avec portrait officiel afy-18.jpeg */}
          {executiveDirector && (
            <MotionReveal className="lg:col-span-6">
              <article className="h-full rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-warm)] p-6 shadow-[var(--shadow-subtle)] md:p-8">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                  {executiveDirector.photoPath ? (
                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-[var(--radius-card)] border-2 border-white shadow-md">
                      <Image
                        src={executiveDirector.photoPath}
                        alt={
                          executiveDirector.photoAlt || executiveDirector.name
                        }
                        fill
                        sizes="96px"
                        className="object-cover object-top"
                      />
                    </div>
                  ) : (
                    <div
                      aria-hidden="true"
                      className="flex h-20 w-20 shrink-0 items-center justify-center rounded-[var(--radius-card)] bg-[var(--color-brand-violet-deep)] font-display text-lg font-bold text-white"
                    >
                      {getInitials(executiveDirector.name)}
                    </div>
                  )}
                  <div>
                    <p className="eyebrow-label text-[var(--color-brand-orange-accessible)]">
                      {executiveDirector.role}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-extrabold text-[var(--color-ink-charcoal)] md:text-2xl">
                      {executiveDirector.name}
                    </h3>
                  </div>
                </div>

                <p className="mt-5 text-base leading-relaxed text-[var(--color-ink-secondary)]">
                  {executiveDirector.bio}
                </p>

                {executiveDirector.competencies && (
                  <div className="mt-6 border-t border-[var(--color-border-neutral)] pt-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-ink-muted)]">
                      Domaines d&apos;expertise
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {executiveDirector.competencies.map((comp) => (
                        <li
                          key={comp}
                          className="rounded-[var(--radius-pill)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] px-3.5 py-1.5 text-xs font-semibold text-[var(--color-ink-charcoal)]"
                        >
                          {comp}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            </MotionReveal>
          )}

          {/* Membres du bureau */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {boardMembers.map((member, idx) => (
              <MotionReveal key={member.id} delay={idx * 0.05}>
                <article className="flex h-full flex-col justify-between rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] p-6 shadow-xs">
                  <div className="flex items-center gap-4">
                    <div
                      aria-hidden="true"
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--radius-control)] bg-[var(--color-brand-violet-soft)] font-display text-sm font-extrabold text-[var(--color-brand-violet-deep)]"
                    >
                      {getInitials(member.name)}
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-brand-orange-accessible)]">
                        {member.role}
                      </p>
                      <h3 className="mt-1 font-display text-base font-bold text-[var(--color-ink-charcoal)] md:text-lg">
                        {member.name}
                      </h3>
                    </div>
                  </div>
                </article>
              </MotionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function NewsPreviewSection({ articles }: { articles: NewsArticle[] }) {
  return (
    <section className="border-b border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] py-[var(--section-py-tight)]">
      <div className="container-institutional">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Actualités et publications"
            title="Suivre nos activités et prises de position."
          />
          <Link
            href="/actualites"
            className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-[var(--color-brand-violet)] hover:text-[var(--color-brand-orange-accessible)]"
          >
            <span>Accéder à l&apos;espace éditorial</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {articles.length === 0 ? (
          <div className="mt-8 flex flex-col justify-between gap-6 rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-warm)] p-7 md:flex-row md:items-center md:p-9">
            <div className="max-w-2xl">
              <h3 className="font-display text-xl font-bold text-[var(--color-ink-charcoal)]">
                Espace éditorial en cours d&apos;alimentation
              </h3>
              <p className="mt-2 text-base leading-relaxed text-[var(--color-ink-muted)]">
                Aucune publication datée n&apos;a encore été mise en ligne. Les
                actualités institutionnelles, activités de terrain et rapports
                seront publiés ici dès leur validation par l&apos;équipe d&apos;AFY.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/galerie"
                className="afy-action-btn inline-flex shrink-0 items-center gap-2 rounded-[var(--radius-pill)] border border-[var(--color-brand-violet)] bg-[var(--color-surface-card)] px-5 py-3 font-display text-sm font-bold text-[var(--color-brand-violet)] hover:bg-[var(--color-brand-violet)] hover:text-white"
              >
                <span>Voir la galerie (18 photos)</span>
              </Link>
              <Link
                href="/projets/askai"
                className="afy-action-btn inline-flex shrink-0 items-center gap-2 rounded-[var(--radius-pill)] bg-[var(--color-brand-violet-deep)] px-5 py-3 font-display text-sm font-bold text-white hover:bg-[var(--color-brand-violet)]"
              >
                <span>Consulter le projet ASKAÏ</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {articles.slice(0, 3).map((article) => (
              <article
                key={article.id}
                className="group flex flex-col justify-between overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-warm)] shadow-[var(--shadow-subtle)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-brand-violet)] hover:shadow-[var(--shadow-elevated)]"
              >
                <div>
                  {article.coverImagePath && (
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--color-surface-dark)]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={article.coverImagePath}
                        alt={article.coverImageAlt || article.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-bold uppercase tracking-wider text-[var(--color-brand-orange-accessible)]">
                        {article.category}
                      </span>
                      {article.publishedAt && (
                        <time
                          dateTime={article.publishedAt}
                          className="text-[var(--color-ink-muted)]"
                        >
                          {article.publishedAt}
                        </time>
                      )}
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold leading-snug text-[var(--color-ink-charcoal)] group-hover:text-[var(--color-brand-violet)]">
                      <Link href={`/actualites/${article.slug}`}>
                        {article.title}
                      </Link>
                    </h3>
                    <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                      {article.excerpt}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-[var(--color-border-neutral)] px-6 py-4">
                  <Link
                    href={`/actualites/${article.slug}`}
                    className="inline-flex items-center gap-1.5 font-display text-xs font-bold text-[var(--color-brand-violet)] hover:text-[var(--color-brand-orange-accessible)]"
                  >
                    <span>Lire la publication</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                  {article.author && (
                    <span className="text-xs text-[var(--color-ink-muted)]">
                      {article.author}
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function EngagementCtaSection() {
  return (
    <section className="bg-[var(--color-surface-soft)] py-[var(--section-py)]">
      <div className="container-institutional">
        <MotionReveal>
          <div className="rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] p-8 shadow-[var(--shadow-elevated)] md:p-12">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="eyebrow-label text-[var(--color-brand-orange-accessible)]">
                  Mobilisation et partenariat
                </p>
                <h2 className="text-h2 mt-3 font-extrabold text-[var(--color-ink-charcoal)]">
                  Le changement durable se construit ensemble.
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--color-ink-secondary)] md:text-lg">
                  Institutions, partenaires techniques, bénévoles ou citoyens :
                  contribuez à la promotion et à la défense des droits des
                  jeunes, des enfants et des femmes au Bénin.
                </p>
              </div>
              <div className="flex flex-col gap-3.5 sm:flex-row lg:col-span-5 lg:flex-col">
                <Link
                  href="/s-engager"
                  className="afy-action-btn group inline-flex min-h-[50px] items-center justify-between gap-3 rounded-[var(--radius-control)] bg-[var(--color-brand-orange)] px-6 py-3 font-display text-sm font-bold text-white hover:bg-[var(--color-brand-orange-hover)] md:text-base"
                >
                  <span>Devenir bénévole ou soutenir AFY</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/partenaires#proposer-partenariat"
                  className="afy-action-btn inline-flex min-h-[50px] items-center justify-between gap-3 rounded-[var(--radius-control)] border border-[var(--color-border-strong)] bg-[var(--color-surface-warm)] px-6 py-3 font-display text-sm font-bold text-[var(--color-ink-charcoal)] hover:border-[var(--color-brand-violet)] md:text-base"
                >
                  <span>Proposer un partenariat</span>
                  <Handshake className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="afy-action-btn inline-flex min-h-[50px] items-center justify-between gap-3 rounded-[var(--radius-control)] border border-[var(--color-brand-violet)]/30 bg-[var(--color-brand-violet-soft)]/60 px-6 py-3 font-display text-sm font-bold text-[var(--color-brand-violet-deep)] hover:bg-[var(--color-brand-violet)] hover:text-white md:text-base"
                >
                  <span>Contacter l&apos;organisation</span>
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
