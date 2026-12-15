"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  ShieldCheck,
  X,
} from "lucide-react";
import type { GalleryCategory, GalleryItem } from "@/types/cms";

gsap.registerPlugin(useGSAP);

const EDITORIAL_CATEGORIES: ("Toutes" | GalleryCategory)[] = [
  "Toutes",
  "Activités de terrain",
  "Projets",
  "Sensibilisation",
  "Formations",
  "Rencontres",
  "Événements",
];

export function GalleryExplorer({ items }: { items: GalleryItem[] }) {
  const gridRef = useRef<HTMLDivElement>(null);
  const [selectedCategory, setSelectedCategory] = useState<
    "Toutes" | GalleryCategory
  >("Toutes");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === "Toutes") return items;
    return items.filter((item) => item.category === selectedCategory);
  }, [items, selectedCategory]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { Toutes: items.length };
    for (const item of items) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, [items]);

  useGSAP(
    () => {
      const container = gridRef.current;
      if (!container) return;
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const cards = container.querySelectorAll("[data-gallery-card]");
      if (prefersReduced) {
        gsap.set(cards, { opacity: 1, y: 0 });
        return;
      }
      gsap.fromTo(
        cards,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.035,
          ease: "power2.out",
          clearProps: "transform",
        }
      );
    },
    { scope: gridRef, dependencies: [selectedCategory] }
  );

  useEffect(() => {
    if (activeIndex === null) return;

    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveIndex(null);
        lastTriggerRef.current?.focus();
      } else if (e.key === "ArrowRight") {
        setActiveIndex((idx) =>
          idx === null ? null : (idx + 1) % filteredItems.length
        );
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((idx) =>
          idx === null
            ? null
            : (idx - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [activeIndex, filteredItems.length]);

  const activeItem =
    activeIndex !== null ? filteredItems[activeIndex] ?? null : null;

  return (
    <div>
      {/* Charte éthique et droit à l'image */}
      <div className="mb-8 flex items-start gap-3.5 rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] p-5 text-sm leading-relaxed text-[var(--color-ink-secondary)] shadow-xs">
        <ShieldCheck
          className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-brand-violet)]"
          aria-hidden="true"
        />
        <p>
          <strong>Archives photographiques officielles d&apos;AFY :</strong>{" "}
          Retrouvez l&apos;ensemble des {items.length} photographies
          d&apos;actions sur le terrain, rencontres institutionnelles, forums
          et sensibilisations communautaires menés par Action For Youth Rights et
          ses partenaires, publiées dans le respect du droit à l&apos;image et
          de la dignité des personnes représentées.
        </p>
      </div>

      {/* Filtres interactifs avec compteurs */}
      <div
        className="flex flex-wrap items-center gap-2.5"
        role="group"
        aria-label="Filtrer la galerie par catégorie"
      >
        {EDITORIAL_CATEGORIES.map((category) => {
          const isSelected = selectedCategory === category;
          const count = categoryCounts[category] ?? 0;
          if (category !== "Toutes" && count === 0) return null;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isSelected}
              onClick={() => {
                setSelectedCategory(category);
                setActiveIndex(null);
              }}
              className={`afy-action-btn inline-flex min-h-[42px] items-center gap-2 rounded-[var(--radius-pill)] px-4 py-2 text-sm font-bold transition-colors ${
                isSelected
                  ? "bg-[var(--color-brand-violet-deep)] text-white shadow-sm"
                  : "border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] text-[var(--color-ink-secondary)] hover:border-[var(--color-brand-orange)] hover:text-[var(--color-ink-charcoal)]"
              }`}
            >
              <span>{category}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-xs ${
                  isSelected
                    ? "bg-[var(--color-brand-orange)] text-white"
                    : "bg-[var(--color-surface-soft)] text-[var(--color-ink-muted)]"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Grille éditoriale asymétrique (18 photographies AFY) */}
      <div
        ref={gridRef}
        className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-12"
      >
        {filteredItems.map((item, idx) => {
          // Composition asymétrique : certaines vignettes mises en valeur sur 6 ou 4 colonnes
          const spanClass =
            idx % 5 === 0
              ? "lg:col-span-6"
              : idx % 5 === 1
                ? "lg:col-span-6"
                : "lg:col-span-4";
          const aspectClass =
            idx % 5 === 0 || idx % 5 === 1 ? "aspect-[16/10]" : "aspect-[4/3]";

          return (
            <figure
              key={item.id}
              data-gallery-card
              className={`group flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] shadow-[var(--shadow-subtle)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-brand-violet)] hover:shadow-[var(--shadow-elevated)] ${spanClass}`}
            >
              <button
                type="button"
                onClick={(e) => {
                  lastTriggerRef.current = e.currentTarget;
                  setActiveIndex(idx);
                }}
                className={`relative block w-full overflow-hidden bg-[var(--color-surface-dark)] text-left focus-visible:outline-offset-0 ${aspectClass}`}
                aria-label={`Agrandir : ${item.title}`}
              >
                <Image
                  src={item.src}
                  alt={item.altText}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 45vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[var(--color-brand-violet-deep)]/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[var(--color-brand-violet-deep)] opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100"
                >
                  <Expand className="h-4 w-4" />
                </span>
                <span className="absolute bottom-3 left-3 rounded-[var(--radius-pill)] bg-[var(--color-brand-violet-deep)]/90 px-3 py-1 text-xs font-bold text-white backdrop-blur-xs">
                  {item.category}
                </span>
              </button>

              <figcaption className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h2 className="font-display text-base font-bold leading-snug text-[var(--color-ink-charcoal)] md:text-lg">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                    {item.caption}
                  </p>
                </div>
                <p className="mt-3 border-t border-[var(--color-border-neutral)] pt-2.5 text-xs font-medium text-[var(--color-ink-muted)]">
                  Crédit : {item.credit}
                </p>
              </figcaption>
            </figure>
          );
        })}
      </div>

      {/* Lightbox haute lisibilité avec pellicule de vignettes */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Aperçu : ${activeItem.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 backdrop-blur-sm sm:p-6"
          onClick={() => {
            setActiveIndex(null);
            lastTriggerRef.current?.focus();
          }}
        >
          <div
            className="flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-[var(--radius-card)] bg-[var(--color-surface-card)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Barre supérieure */}
            <div className="flex items-center justify-between gap-4 border-b border-[var(--color-border-neutral)] px-5 py-3.5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-brand-orange-accessible)]">
                  {activeIndex + 1} / {filteredItems.length} — {activeItem.category}
                </p>
                <h3 className="font-display text-base font-bold text-[var(--color-ink-charcoal)] md:text-lg">
                  {activeItem.title}
                </h3>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => {
                  setActiveIndex(null);
                  lastTriggerRef.current?.focus();
                }}
                aria-label="Fermer la fenêtre d'aperçu"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-control)] border border-[var(--color-border-neutral)] text-[var(--color-ink-charcoal)] hover:bg-[var(--color-surface-soft)]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Image principale */}
            <div className="relative h-[50vh] min-h-[280px] w-full bg-[var(--color-surface-dark)] sm:h-[58vh]">
              <Image
                src={activeItem.src}
                alt={activeItem.altText}
                fill
                sizes="95vw"
                className="object-contain"
              />
            </div>

            {/* Légende & Contrôles */}
            <div className="flex flex-col justify-between gap-4 border-t border-[var(--color-border-neutral)] px-5 py-4 sm:flex-row sm:items-center">
              <div className="text-sm text-[var(--color-ink-muted)]">
                <p className="font-medium text-[var(--color-ink-charcoal)]">
                  {activeItem.caption}
                </p>
                <p className="mt-1 text-xs">
                  {activeItem.credit} — {activeItem.license}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + filteredItems.length) %
                        filteredItems.length
                    )
                  }
                  aria-label="Image précédente"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-control)] border border-[var(--color-border-strong)] bg-[var(--color-surface-card)] text-[var(--color-ink-charcoal)] hover:bg-[var(--color-surface-soft)]"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex + 1) % filteredItems.length)
                  }
                  aria-label="Image suivante"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-control)] border border-[var(--color-border-strong)] bg-[var(--color-surface-card)] text-[var(--color-ink-charcoal)] hover:bg-[var(--color-surface-soft)]"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Pellicule de vignettes */}
            <div className="flex gap-2 overflow-x-auto border-t border-[var(--color-border-neutral)] bg-[var(--color-surface-warm)] px-5 py-3">
              {filteredItems.map((thumb, tIdx) => (
                <button
                  key={thumb.id}
                  type="button"
                  onClick={() => setActiveIndex(tIdx)}
                  aria-label={`Voir ${thumb.title}`}
                  className={`relative h-12 w-16 shrink-0 overflow-hidden rounded border-2 transition-opacity ${
                    tIdx === activeIndex
                      ? "border-[var(--color-brand-orange)] opacity-100"
                      : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={thumb.src}
                    alt={thumb.title}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
