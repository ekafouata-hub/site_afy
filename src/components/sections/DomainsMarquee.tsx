"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, PauseCircle } from "lucide-react";
import type { InterventionDomain } from "@/types/cms";

interface DomainsMarqueeProps {
  domains: InterventionDomain[];
  onSelectDomain?: (slug: string) => void;
  title?: string;
  subtitle?: string;
}

export function DomainsMarquee({
  domains,
  onSelectDomain,
  title = "Parcours continu des onze domaines d'intervention",
  subtitle = "Survolez une carte pour mettre le défilement en pause et lire tranquillement, ou cliquez pour consulter le détail complet de l'axe.",
}: DomainsMarqueeProps) {
  const loopDomains = [...domains, ...domains];

  return (
    <div className="mt-12 border-t border-[var(--color-border-neutral)] pt-10">
      <div className="container-institutional mb-6 flex flex-col justify-between gap-3 md:flex-row md:items-end">
        <div>
          <p className="eyebrow-label text-[var(--color-brand-orange-accessible)]">
            Panorama défilant — 11 Domaines
          </p>
          <h3 className="text-h3 mt-1.5 font-extrabold text-[var(--color-ink-charcoal)]">
            {title}
          </h3>
          <p className="mt-1.5 max-w-2xl text-sm text-[var(--color-ink-muted)] md:text-base">
            {subtitle}
          </p>
        </div>
        <span className="inline-flex items-center gap-2 self-start rounded-[var(--radius-pill)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] px-3.5 py-1.5 text-xs font-semibold text-[var(--color-ink-muted)] md:self-auto">
          <PauseCircle
            className="h-4 w-4 text-[var(--color-brand-orange)]"
            aria-hidden="true"
          />
          <span>Pause automatique au survol</span>
        </span>
      </div>

      <div
        className="marquee-wrapper relative overflow-hidden py-3"
        aria-label="Bandeau défilant des onze domaines d'intervention d'AFY"
      >
        <div
          className="marquee-track-left"
          style={{ animationDuration: "54s" }}
        >
          {loopDomains.map((domain, idx) => {
            const cardInner = (
              <article className="group relative mx-3 flex h-full w-[320px] shrink-0 flex-col justify-between overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] shadow-[var(--shadow-subtle)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--color-brand-orange)] hover:shadow-[var(--shadow-elevated)] sm:w-[360px]">
                {/* Bande supérieure stylisée Domaine XX */}
                <div>
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[var(--color-surface-dark)]">
                    <Image
                      src={domain.imagePath}
                      alt={domain.imageAlt}
                      fill
                      sizes="360px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent"
                    />
                    {/* Badge stylisé Domaine XX */}
                    <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-[var(--radius-pill)] border border-white/25 bg-[var(--color-brand-violet-deep)]/90 px-3 py-1 backdrop-blur-xs">
                      <span className="h-2 w-2 rounded-full bg-[var(--color-brand-orange)]" />
                      <span className="font-editorial text-sm italic tracking-wide text-white">
                        Domaine
                      </span>
                      <span className="font-display text-xs font-extrabold tracking-widest text-[var(--color-brand-orange-on-dark)]">
                        {domain.indexNumber}
                      </span>
                    </div>

                    {/* Numéro filigrane */}
                    <span
                      aria-hidden="true"
                      className="absolute bottom-2 right-4 font-display text-4xl font-black tracking-tighter text-white/20 transition-colors group-hover:text-[var(--color-brand-orange-on-dark)]/45"
                    >
                      {domain.indexNumber}
                    </span>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center gap-2">
                      <span className="h-0.5 w-7 rounded-full bg-[var(--color-brand-orange)] transition-all duration-300 group-hover:w-12" />
                      <span className="font-display text-[0.7rem] font-extrabold uppercase tracking-[0.16em] text-[var(--color-brand-violet)]">
                        Axe stratégique {domain.indexNumber}
                      </span>
                    </div>

                    <h4 className="mt-2.5 font-display text-lg font-extrabold leading-snug text-[var(--color-ink-charcoal)] transition-colors group-hover:text-[var(--color-brand-violet)]">
                      {domain.title}
                    </h4>

                    <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                      {domain.editorialSummary}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[var(--color-border-neutral)] bg-[var(--color-surface-soft)]/50 px-5 py-3.5">
                  <span className="inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-wider text-[var(--color-brand-orange-accessible)]">
                    <span>Explorer cet axe</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                  {domain.linkedProjectSlugs.includes("askai") && (
                    <span className="rounded-[var(--radius-pill)] bg-[var(--color-brand-violet-soft)] px-2.5 py-0.5 text-[0.7rem] font-bold text-[var(--color-brand-violet)]">
                      ASKAÏ
                    </span>
                  )}
                </div>
              </article>
            );

            if (onSelectDomain) {
              return (
                <button
                  key={`${domain.id}-${idx}`}
                  type="button"
                  onClick={() => onSelectDomain(domain.slug)}
                  className="text-left focus-visible:outline-offset-2"
                >
                  {cardInner}
                </button>
              );
            }

            return (
              <Link
                key={`${domain.id}-${idx}`}
                href={`/domaines#${domain.slug}`}
                className="block focus-visible:outline-offset-2"
              >
                {cardInner}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

