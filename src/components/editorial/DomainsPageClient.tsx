"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
} from "lucide-react";
import { DomainsMarquee } from "@/components/sections/DomainsMarquee";
import type { InterventionDomain, ProjectEntry } from "@/types/cms";

gsap.registerPlugin(useGSAP);

interface DomainsPageClientProps {
  domains: InterventionDomain[];
  projects: ProjectEntry[];
}

export function DomainsPageClient({
  domains,
  projects,
}: DomainsPageClientProps) {
  const [selectedSlug, setSelectedSlug] = useState<string>(
    domains[0]?.slug || ""
  );
  const spotlightRef = useRef<HTMLDivElement>(null);

  // Synchronisation automatique avec le hash URL (ex: /domaines#droits-des-enfants-et-des-jeunes)
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (hash && domains.some((d) => d.slug === hash)) {
        setSelectedSlug(hash);
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [domains]);

  const activeIndex = Math.max(
    0,
    domains.findIndex((d) => d.slug === selectedSlug)
  );
  const activeDomain = domains[activeIndex] ?? domains[0];
  const linkedProjects = projects.filter((p) =>
    activeDomain.linkedProjectSlugs.includes(p.slug)
  );

  useGSAP(
    () => {
      const el = spotlightRef.current;
      if (!el) return;
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;
      gsap.fromTo(
        el,
        { opacity: 0.4, y: 12 },
        { opacity: 1, y: 0, duration: 0.38, ease: "power2.out", clearProps: "transform" }
      );
    },
    { scope: spotlightRef, dependencies: [activeDomain.slug] }
  );

  const selectDomain = (slug: string, scrollToSpotlight = false) => {
    setSelectedSlug(slug);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${slug}`);
    }
    if (scrollToSpotlight && spotlightRef.current) {
      spotlightRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  };

  const goPrev = () => {
    const prev = domains[(activeIndex - 1 + domains.length) % domains.length];
    if (prev) selectDomain(prev.slug);
  };

  const goNext = () => {
    const next = domains[(activeIndex + 1) % domains.length];
    if (next) selectDomain(next.slug);
  };

  // Distribution asymétrique éditoriale pour les 11 tuiles d'actions
  const getGridSpanClass = (idx: number) => {
    if (idx === 0 || idx === 1) return "lg:col-span-6";
    if (idx >= 2 && idx <= 4) return "lg:col-span-4";
    if (idx === 5 || idx === 6) return "lg:col-span-6";
    return "lg:col-span-3";
  };

  return (
    <>
      {/* Section 1 : Grille interactive asymétrique des 11 Actions */}
      <section className="border-b border-[var(--color-border-neutral)] bg-[var(--color-surface-soft)]/50 py-14 md:py-16">
        <div className="container-institutional">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="eyebrow-label text-[var(--color-brand-orange-accessible)]">
                Architecture de nos 11 actions
              </p>
              <h2 className="text-h2 mt-2 font-extrabold text-[var(--color-ink-charcoal)]">
                Sélectionnez un axe pour explorer son contenu.
              </h2>
            </div>
            <p className="text-sm font-medium text-[var(--color-ink-muted)]">
              Survolez pour prévisualiser · Cliquez pour ouvrir l&apos;axe en
              détail ci-dessous
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Sélecteur interactif des 11 actions d'AFY"
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12"
          >
            {domains.map((domain, idx) => {
              const isSelected = domain.slug === activeDomain.slug;
              return (
                <button
                  key={domain.id}
                  id={domain.slug}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => selectDomain(domain.slug, true)}
                  className={`group relative flex min-h-[146px] flex-col justify-between overflow-hidden rounded-[var(--radius-card)] border p-5 text-left transition-all duration-300 hover:-translate-y-1 active:scale-[0.985] ${getGridSpanClass(
                    idx
                  )} ${
                    isSelected
                      ? "border-[var(--color-brand-orange)] bg-[var(--color-brand-violet-deep)] text-white shadow-[var(--shadow-elevated)]"
                      : "border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] text-[var(--color-ink-charcoal)] shadow-xs hover:border-[var(--color-brand-violet)] hover:shadow-[var(--shadow-elevated)]"
                  }`}
                >
                  {/* Aperçu photographique subtil au survol / actif */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
                      isSelected
                        ? "opacity-20"
                        : "opacity-0 group-hover:opacity-12"
                    }`}
                  >
                    <Image
                      src={domain.imagePath}
                      alt=""
                      fill
                      sizes="400px"
                      className="object-cover"
                    />
                  </div>

                  {/* Barre supérieure animée */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-1 transition-transform duration-300 origin-left ${
                      isSelected
                        ? "scale-x-100 bg-[var(--color-brand-orange)]"
                        : "scale-x-0 bg-gradient-to-r from-[var(--color-brand-orange)] to-[var(--color-brand-violet)] group-hover:scale-x-100"
                    }`}
                  />

                  <div className="relative flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-2 rounded-[var(--radius-pill)] px-3 py-1 text-xs font-extrabold tracking-wider ${
                        isSelected
                          ? "bg-[var(--color-brand-orange)] text-white"
                          : "bg-[var(--color-brand-violet-soft)] text-[var(--color-brand-violet)] group-hover:bg-[var(--color-brand-orange)] group-hover:text-white"
                      }`}
                    >
                      <span className="font-editorial text-sm italic font-normal">
                        Domaine
                      </span>
                      <span>{domain.indexNumber}</span>
                    </span>

                    <span
                      aria-hidden="true"
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-full transition-all duration-200 ${
                        isSelected
                          ? "bg-white/15 text-[var(--color-brand-orange-on-dark)]"
                          : "bg-[var(--color-surface-soft)] text-[var(--color-brand-violet)] group-hover:translate-x-0.5 group-hover:bg-[var(--color-brand-violet)] group-hover:text-white"
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="relative mt-4">
                    <h3 className="font-display text-base font-bold leading-snug md:text-lg">
                      {domain.title}
                    </h3>
                    <p
                      className={`mt-2 inline-flex items-center gap-1.5 text-xs font-semibold transition-all ${
                        isSelected
                          ? "text-[var(--color-brand-orange-on-dark)]"
                          : "text-[var(--color-ink-muted)] group-hover:text-[var(--color-brand-orange-accessible)]"
                      }`}
                    >
                      <span>
                        {isSelected ? "Axe sélectionné" : "Consulter cet axe"}
                      </span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 2 : Scène détaillée de l'Action sélectionnée */}
      <section className="border-b border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] py-[var(--section-py)]">
        <div className="container-institutional">
          <div
            ref={spotlightRef}
            role="tabpanel"
            aria-label={activeDomain.title}
            className="scroll-mt-28 overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-warm)] shadow-[var(--shadow-elevated)]"
          >
            <div className="grid lg:grid-cols-12">
              <div className="relative min-h-[300px] bg-[var(--color-surface-dark)] lg:col-span-5">
                <Image
                  key={activeDomain.imagePath}
                  src={activeDomain.imagePath}
                  alt={activeDomain.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 text-xs text-white/90">
                  {activeDomain.imageCaption}
                </div>
              </div>

              <div className="flex flex-col justify-between p-7 md:p-10 lg:col-span-7">
                <div>
                  {/* En-tête stylisé Domaine XX */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--color-border-neutral)] pb-5">
                    <div className="inline-flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-control)] bg-[var(--color-brand-violet-deep)] font-display text-base font-extrabold text-[var(--color-brand-orange-on-dark)]">
                        {activeDomain.indexNumber}
                      </span>
                      <div>
                        <p className="font-editorial text-lg italic leading-none text-[var(--color-brand-orange-accessible)]">
                          Domaine d&apos;intervention
                        </p>
                        <p className="mt-1 font-display text-xs font-bold uppercase tracking-widest text-[var(--color-ink-muted)]">
                          Axe {activeDomain.indexNumber} sur {domains.length}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={goPrev}
                        aria-label="Domaine précédent"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface-card)] text-[var(--color-ink-charcoal)] transition-all hover:border-[var(--color-brand-violet)] hover:text-[var(--color-brand-violet)] active:scale-95"
                      >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={goNext}
                        aria-label="Domaine suivant"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface-card)] text-[var(--color-ink-charcoal)] transition-all hover:border-[var(--color-brand-violet)] hover:text-[var(--color-brand-violet)] active:scale-95"
                      >
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <h2 className="text-h2 mt-6 font-extrabold text-[var(--color-ink-charcoal)]">
                    {activeDomain.title}
                  </h2>

                  <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-charcoal)] md:text-lg">
                    {activeDomain.editorialSummary}
                  </p>

                  <div className="mt-5 flex items-start gap-3 rounded-[var(--radius-control)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] p-4">
                    <Compass
                      className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-brand-violet)]"
                      aria-hidden="true"
                    />
                    <p className="text-sm leading-relaxed text-[var(--color-ink-secondary)] md:text-base">
                      {activeDomain.institutionalContext}
                    </p>
                  </div>

                  {linkedProjects.length > 0 && (
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--color-ink-muted)]">
                        <CheckCircle2
                          className="h-4 w-4 text-[var(--color-brand-orange-accessible)]"
                          aria-hidden="true"
                        />
                        <span>Projet associé :</span>
                      </span>
                      {linkedProjects.map((lp) => (
                        <Link
                          key={lp.id}
                          href={`/projets/${lp.slug}`}
                          className="afy-action-btn inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] bg-[var(--color-brand-violet-soft)] px-4 py-1.5 font-display text-xs font-bold text-[var(--color-brand-violet)] hover:bg-[var(--color-brand-violet)] hover:text-white"
                        >
                          <span>{lp.acronym || lp.title}</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[var(--color-border-neutral)] pt-6">
                  <Link
                    href="/projets"
                    className="afy-action-btn inline-flex items-center gap-2 rounded-[var(--radius-pill)] bg-[var(--color-brand-orange)] px-6 py-2.5 font-display text-sm font-bold text-white hover:bg-[var(--color-brand-orange-hover)]"
                  >
                    <span>Voir nos projets</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/contact"
                    className="afy-action-btn inline-flex items-center rounded-[var(--radius-pill)] border border-[var(--color-border-strong)] bg-[var(--color-surface-card)] px-6 py-2.5 font-display text-sm font-bold text-[var(--color-ink-charcoal)] hover:border-[var(--color-brand-violet)]"
                  >
                    Contacter AFY
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 : Bandeau défilant des 11 Domaines (pause au survol) */}
      <section className="bg-[var(--color-surface-warm)] pb-14">
        <DomainsMarquee
          domains={domains}
          onSelectDomain={(slug) => selectDomain(slug, true)}
          title="Tous nos domaines en défilement continu"
          subtitle="Survolez une carte pour arrêter le défilement et lire le domaine, ou cliquez pour l'ouvrir dans l'espace détaillé ci-dessus."
        />
      </section>
    </>
  );
}

