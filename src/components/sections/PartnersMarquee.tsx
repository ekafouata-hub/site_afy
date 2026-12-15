import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, Handshake } from "lucide-react";
import type { PartnerEntity } from "@/types/cms";

function LogoMarqueeCard({ entity }: { entity: PartnerEntity }) {
  return (
    <div className="mx-2.5 flex w-56 shrink-0 flex-col items-center justify-between rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] p-4 shadow-[var(--shadow-subtle)] transition-transform duration-200 hover:-translate-y-0.5 sm:w-60">
      <div className="relative flex h-20 w-full items-center justify-center rounded-[var(--radius-control)] bg-white px-2">
        {entity.logoPath ? (
          <Image
            src={entity.logoPath}
            alt={`Logo officiel : ${entity.name}`}
            fill
            sizes="220px"
            className="object-contain p-1.5"
          />
        ) : (
          <span className="text-center font-display text-sm font-bold text-[#2B0938]">
            {entity.name}
          </span>
        )}
      </div>
      <p className="mt-2.5 line-clamp-1 w-full pt-1 text-center text-xs font-semibold text-[var(--color-ink-secondary)]">
        {entity.name}
      </p>
    </div>
  );
}

export function PartnersMarquee({
  donors,
  partners,
}: {
  donors: PartnerEntity[];
  partners: PartnerEntity[];
}) {
  const donorLoop = [...donors, ...donors];
  const partnerLoop = [...partners, ...partners];

  return (
    <section className="overflow-hidden border-b border-[var(--color-border-neutral)] bg-[var(--color-surface-warm)] py-[var(--section-py)]">
      <div className="container-institutional">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="eyebrow-label text-[var(--color-brand-orange-accessible)]">
              Bailleurs et partenaires
            </p>
            <h2 className="text-h2 mt-3 font-extrabold text-[var(--color-ink-charcoal)]">
              Des alliances solides pour la paix et les droits humains.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-secondary)] md:text-lg">
              Action For Youth Rights collabore avec des bailleurs
              internationaux, des agences onusiennes, des institutions
              publiques béninoises et des réseaux de la société civile.
            </p>
          </div>
          <Link
            href="/partenaires"
            className="afy-action-btn inline-flex shrink-0 items-center gap-2 self-start rounded-[var(--radius-pill)] bg-[var(--color-brand-violet-deep)] px-5 py-3 font-display text-sm font-bold text-white hover:bg-[var(--color-brand-violet)] md:self-auto"
          >
            <span>Voir tous les partenaires</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Bandeau défilant 1 : Nos Bailleurs */}
      <div className="mt-10">
        <div className="container-institutional mb-4 flex items-center gap-2.5">
          <Building2
            className="h-5 w-5 text-[var(--color-brand-orange-accessible)]"
            aria-hidden="true"
          />
          <h3 className="font-display text-base font-bold uppercase tracking-wider text-[var(--color-ink-charcoal)]">
            Nos Bailleurs
          </h3>
        </div>
        <div
          className="marquee-wrapper relative overflow-hidden py-2"
          aria-label="Bandeau défilant des bailleurs de fonds"
        >
          <div className="marquee-track-left">
            {donorLoop.map((donor, idx) => (
              <LogoMarqueeCard key={`${donor.id}-${idx}`} entity={donor} />
            ))}
          </div>
        </div>
      </div>

      {/* Bandeau défilant 2 : Nos Partenaires */}
      <div className="mt-8">
        <div className="container-institutional mb-4 flex items-center gap-2.5">
          <Handshake
            className="h-5 w-5 text-[var(--color-brand-violet)]"
            aria-hidden="true"
          />
          <h3 className="font-display text-base font-bold uppercase tracking-wider text-[var(--color-ink-charcoal)]">
            Nos Partenaires
          </h3>
        </div>
        <div
          className="marquee-wrapper relative overflow-hidden py-2"
          aria-label="Bandeau défilant des partenaires institutionnels"
        >
          <div className="marquee-track-right">
            {partnerLoop.map((partner, idx) => (
              <LogoMarqueeCard
                key={`${partner.id}-${idx}`}
                entity={partner}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

