"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Layers,
  MousePointerClick,
  X,
} from "lucide-react";
import type { InterventionDomain } from "@/types/cms";
import { DomainsMarquee } from "@/components/sections/DomainsMarquee";

interface InteractiveDomainsSectionProps {
  domains: InterventionDomain[];
}

export function InteractiveDomainsSection({
  domains,
}: InteractiveDomainsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<"interactive" | "all">("interactive");
  const [mobileModalOpen, setMobileModalOpen] = useState(false);
  const mobileCloseBtnRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const activeDomain = domains[activeIndex] ?? domains[0];

  useEffect(() => {
    if (!mobileModalOpen) return;

    mobileCloseBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileModalOpen(false);
        lastTriggerRef.current?.focus();
      } else if (e.key === "ArrowRight") {
        setActiveIndex((idx) => (idx + 1) % domains.length);
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((idx) => (idx - 1 + domains.length) % domains.length);
      }
    };

    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileModalOpen, domains.length]);

  const handleDomainClick = (
    idx: number,
    triggerEl: HTMLButtonElement | null
  ) => {
    setActiveIndex(idx);
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      lastTriggerRef.current = triggerEl;
      setMobileModalOpen(true);
    }
  };

  return (
    <section className="border-b border-[var(--color-border-neutral)] bg-[var(--color-surface-warm)] py-[var(--section-py)]">
      <div className="container-institutional">
        {/* En-tête + Contrôles de vue */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="eyebrow-label text-[var(--color-brand-orange-accessible)]">
              Nos domaines d&apos;intervention
            </p>
            <h2 className="text-h2 mt-3 font-extrabold text-[var(--color-ink-charcoal)]">
              Agir sur les enjeux qui façonnent notre avenir collectif.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-secondary)] md:text-lg">
              Onze axes complémentaires structurent le plaidoyer et les
              interventions d&apos;AFY auprès des institutions, des jeunes, des
              enfants et des femmes.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Mode d'affichage des domaines"
              className="inline-flex rounded-[var(--radius-pill)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] p-1 shadow-xs"
            >
              <button
                type="button"
                onClick={() => setViewMode("interactive")}
                aria-pressed={viewMode === "interactive"}
                className={`inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] px-4 py-2 text-sm font-semibold transition-colors ${
                  viewMode === "interactive"
                    ? "bg-[var(--color-brand-violet-deep)] text-white"
                    : "text-[var(--color-ink-secondary)] hover:text-[var(--color-ink-charcoal)]"
                }`}
              >
                <MousePointerClick className="h-4 w-4" aria-hidden="true" />
                <span>Explorateur interactif</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("all")}
                aria-pressed={viewMode === "all"}
                className={`inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] px-4 py-2 text-sm font-semibold transition-colors ${
                  viewMode === "all"
                    ? "bg-[var(--color-brand-violet-deep)] text-white"
                    : "text-[var(--color-ink-secondary)] hover:text-[var(--color-ink-charcoal)]"
                }`}
              >
                <Layers className="h-4 w-4" aria-hidden="true" />
                <span>Tous les 11 axes</span>
              </button>
            </div>

            <Link
              href="/domaines"
              className="afy-action-btn inline-flex items-center gap-2 rounded-[var(--radius-pill)] border border-[var(--color-brand-violet)] bg-[var(--color-surface-card)] px-5 py-2.5 font-display text-sm font-bold text-[var(--color-brand-violet)] hover:bg-[var(--color-brand-violet)] hover:text-white"
            >
              <span>Page détaillée</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {viewMode === "interactive" ? (
          <div className="mt-10">
            <p className="mb-5 text-sm font-medium text-[var(--color-ink-muted)]">
              <span className="hidden lg:inline">
                Survolez ou cliquez sur un axe pour afficher sa fiche détaillée
                et ses actions associées.
              </span>
              <span className="lg:hidden">
                Touchez un domaine pour ouvrir sa présentation détaillée.
              </span>
            </p>

            <div className="grid items-start gap-8 lg:grid-cols-12">
              {/* Liste interactive des 11 axes (aperçu automatique actif au survol sur desktop + modale captive au clic sur mobile) */}
              <div
                className="space-y-2.5 lg:col-span-6"
                role="tablist"
                aria-label="Liste des onze domaines d'intervention"
              >
                {domains.map((domain, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={domain.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={(e) => handleDomainClick(idx, e.currentTarget)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={`group relative flex w-full items-center justify-between gap-4 rounded-[var(--radius-card)] border px-5 py-4 text-left transition-all duration-200 active:scale-[0.985] ${
                        isActive
                          ? "border-[var(--color-brand-violet)] bg-[var(--color-brand-violet-deep)] text-white shadow-[var(--shadow-elevated)]"
                          : "border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] text-[var(--color-ink-charcoal)] hover:-translate-y-0.5 hover:border-[var(--color-brand-orange)] hover:bg-[var(--color-brand-orange-soft)]/45 hover:shadow-[var(--shadow-subtle)]"
                      }`}
                    >
                      {/* Barre latérale animée */}
                      <span
                        aria-hidden="true"
                        className={`absolute bottom-2.5 left-0 top-2.5 w-1 rounded-r-full transition-all duration-200 ${
                          isActive
                            ? "bg-[var(--color-brand-orange)]"
                            : "bg-transparent group-hover:bg-[var(--color-brand-orange)]"
                        }`}
                      />

                      <span className="flex items-baseline gap-3.5 pl-1.5">
                        <span
                          className={`font-display text-sm font-extrabold tracking-wider ${
                            isActive
                              ? "text-[var(--color-brand-orange-on-dark)]"
                              : "text-[var(--color-brand-orange-accessible)]"
                          }`}
                        >
                          {domain.indexNumber}
                        </span>
                        <span className="font-display text-base font-bold leading-snug md:text-[1.0625rem]">
                          {domain.title}
                        </span>
                      </span>

                      <span
                        aria-hidden="true"
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform duration-200 ${
                          isActive
                            ? "translate-x-0.5 bg-[var(--color-brand-orange)] text-white"
                            : "bg-[var(--color-surface-soft)] text-[var(--color-brand-violet)] group-hover:translate-x-1 group-hover:bg-[var(--color-brand-orange)] group-hover:text-white"
                        }`}
                      >
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Panneau de prévisualisation éditoriale sur ordinateur (>= lg) */}
              <div
                role="tabpanel"
                aria-label={activeDomain.title}
                className="hidden lg:sticky lg:top-24 lg:col-span-6 lg:block"
              >
                <article className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] shadow-[var(--shadow-elevated)]">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--color-surface-dark)]">
                    <Image
                      key={activeDomain.imagePath}
                      src={activeDomain.imagePath}
                      alt={activeDomain.imageAlt}
                      fill
                      sizes="50vw"
                      className="object-cover transition-opacity duration-300"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[var(--color-brand-violet-deep)]/85 via-[var(--color-brand-violet-deep)]/20 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                      <span className="inline-flex rounded-[var(--radius-pill)] bg-[var(--color-brand-orange)] px-3 py-1 font-display text-xs font-extrabold tracking-wider text-white">
                        AXE {activeDomain.indexNumber} / 11
                      </span>
                      <h3 className="mt-2.5 font-display text-xl font-extrabold leading-snug text-white md:text-2xl">
                        {activeDomain.title}
                      </h3>
                    </div>
                  </div>

                  <div className="p-6 md:p-8">
                    <p className="text-base leading-relaxed text-[var(--color-ink-charcoal)] md:text-[1.0625rem]">
                      {activeDomain.editorialSummary}
                    </p>
                    <p className="mt-3.5 text-sm leading-relaxed text-[var(--color-ink-muted)] md:text-base">
                      {activeDomain.institutionalContext}
                    </p>
                    <p className="mt-4 border-l-2 border-[var(--color-brand-orange)] pl-3.5 text-xs font-medium text-[var(--color-ink-muted)]">
                      {activeDomain.imageCaption}
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[var(--color-border-neutral)] pt-6">
                      <Link
                        href={`/domaines#${activeDomain.slug}`}
                        className="afy-action-btn group inline-flex min-h-[46px] items-center gap-2 rounded-[var(--radius-pill)] bg-[var(--color-brand-orange)] px-6 py-2.5 font-display text-sm font-bold text-white hover:bg-[var(--color-brand-orange-hover)]"
                      >
                        <span>Approfondir cet axe</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>

                      {activeDomain.linkedProjectSlugs.includes("askai") && (
                        <Link
                          href="/projets/askai"
                          className="afy-action-btn inline-flex min-h-[46px] items-center gap-2 rounded-[var(--radius-pill)] border border-[var(--color-brand-violet)] bg-[var(--color-brand-violet-soft)] px-5 py-2.5 font-display text-sm font-bold text-[var(--color-brand-violet)] hover:bg-[var(--color-brand-violet)] hover:text-white"
                        >
                          <span>Projet lié : ASKAÏ</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </div>
        ) : (
          /* Vue complète optionnelle des 11 axes */
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {domains.map((domain) => (
              <article
                key={domain.id}
                className="group flex flex-col justify-between overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-brand-violet)] hover:shadow-[var(--shadow-elevated)]"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--color-surface-soft)]">
                    <Image
                      src={domain.imagePath}
                      alt={domain.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6">
                    <span className="font-display text-xs font-extrabold tracking-widest text-[var(--color-brand-orange-accessible)]">
                      AXE {domain.indexNumber}
                    </span>
                    <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[var(--color-ink-charcoal)]">
                      {domain.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-muted)]">
                      {domain.editorialSummary}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[var(--color-border-neutral)] px-6 py-4">
                  <Link
                    href={`/domaines#${domain.slug}`}
                    className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-[var(--color-brand-violet)] transition-colors group-hover:text-[var(--color-brand-orange-accessible)]"
                  >
                    <span>Découvrir</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                  {domain.linkedProjectSlugs.includes("askai") && (
                    <Link
                      href="/projets/askai"
                      className="rounded-[var(--radius-pill)] bg-[var(--color-brand-violet-soft)] px-3 py-1 text-xs font-bold text-[var(--color-brand-violet)] hover:bg-[var(--color-brand-violet)] hover:text-white"
                    >
                      ASKAÏ
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Bandeau défilant des 11 Domaines (pause au survol) */}
      <DomainsMarquee domains={domains} />

      {/* Fenêtre captive sur mobile/tablette (< lg) lors du clic sur un domaine */}
      {mobileModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Détails : ${activeDomain.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs lg:hidden"
          onClick={() => {
            setMobileModalOpen(false);
            lastTriggerRef.current?.focus();
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] shadow-2xl"
          >
            {/* En-tête de la fenêtre captive */}
            <div className="flex items-center justify-between gap-3 border-b border-[var(--color-border-neutral)] bg-[var(--color-brand-violet-deep)] px-4 py-3 text-white">
              <div className="flex items-center gap-2.5">
                <span className="rounded-[var(--radius-pill)] bg-[var(--color-brand-orange)] px-3 py-0.5 font-display text-xs font-extrabold tracking-wider text-white">
                  AXE {activeDomain.indexNumber} / 11
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label="Domaine précédent"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + domains.length) % domains.length
                      )
                    }
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white active:scale-95"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Domaine suivant"
                    onClick={() =>
                      setActiveIndex((activeIndex + 1) % domains.length)
                    }
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white active:scale-95"
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <button
                ref={mobileCloseBtnRef}
                type="button"
                aria-label="Fermer l'aperçu du domaine"
                onClick={() => {
                  setMobileModalOpen(false);
                  lastTriggerRef.current?.focus();
                }}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white active:scale-95"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Corps défilant de la fenêtre captive */}
            <div className="overflow-y-auto">
              <div className="relative aspect-[16/10] w-full bg-[var(--color-surface-dark)]">
                <Image
                  key={activeDomain.imagePath}
                  src={activeDomain.imagePath}
                  alt={activeDomain.imageAlt}
                  fill
                  sizes="92vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
                />
                <h3 className="absolute bottom-3 left-4 right-4 font-display text-lg font-extrabold leading-snug text-white">
                  {activeDomain.title}
                </h3>
              </div>

              <div className="space-y-3.5 p-5">
                <p className="text-base leading-relaxed text-[var(--color-ink-charcoal)]">
                  {activeDomain.editorialSummary}
                </p>
                <p className="text-sm leading-relaxed text-[var(--color-ink-muted)]">
                  {activeDomain.institutionalContext}
                </p>
                <p className="border-l-2 border-[var(--color-brand-orange)] pl-3 text-xs font-medium text-[var(--color-ink-muted)]">
                  {activeDomain.imageCaption}
                </p>
              </div>
            </div>

            {/* Pied avec actions */}
            <div className="flex flex-wrap items-center gap-2.5 border-t border-[var(--color-border-neutral)] bg-[var(--color-surface-warm)] px-5 py-3.5">
              <Link
                href={`/domaines#${activeDomain.slug}`}
                onClick={() => setMobileModalOpen(false)}
                className="afy-action-btn inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-[var(--radius-pill)] bg-[var(--color-brand-orange)] px-5 py-2.5 font-display text-sm font-bold text-white"
              >
                <span>Approfondir cet axe</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              {activeDomain.linkedProjectSlugs.includes("askai") && (
                <Link
                  href="/projets/askai"
                  onClick={() => setMobileModalOpen(false)}
                  className="afy-action-btn inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[var(--radius-pill)] border border-[var(--color-brand-violet)] bg-[var(--color-brand-violet-soft)] px-4 py-2.5 font-display text-sm font-bold text-[var(--color-brand-violet)]"
                >
                  <span>ASKAÏ</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
