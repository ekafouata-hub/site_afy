"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  MapPin,
  Shield,
  Users,
} from "lucide-react";
import type { ProjectEntry } from "@/types/cms";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type TabKey = "overview" | "objectives" | "localities" | "gallery";

export function FeaturedProjectShowcase({
  project,
}: {
  project: ProjectEntry;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeTab, setActiveTab] = useState<TabKey>("overview");
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  useGSAP(
    () => {
      const el = sectionRef.current;
      if (!el) return;

      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const cards = el.querySelectorAll("[data-askai-stagger]");
      const counters = el.querySelectorAll<HTMLElement>("[data-count-target]");

      if (prefersReduced) {
        gsap.set(cards, { opacity: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        cards,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            once: true,
          },
        }
      );

      counters.forEach((counter) => {
        const target = Number(counter.dataset.countTarget || "0");
        const suffix = counter.dataset.countSuffix || "";
        const proxy = { val: 0 };
        gsap.to(proxy, {
          val: target,
          duration: 1.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: counter,
            start: "top 88%",
            once: true,
          },
          onUpdate: () => {
            counter.textContent = `${Math.round(proxy.val)}${suffix}`;
          },
        });
      });
    },
    { scope: sectionRef }
  );

  const photos =
    project.galleryImages.length > 0
      ? project.galleryImages
      : project.heroImagePath
        ? [
            {
              src: project.heroImagePath,
              alt: project.heroImageAlt || project.title,
              caption: project.heroImageCaption || "",
              isIllustrative: false,
            },
          ]
        : [];

  const currentPhoto = photos[activePhotoIndex] ?? photos[0];

  const tabs: { key: TabKey; label: string }[] = [
    { key: "overview", label: "Vue d'ensemble" },
    { key: "objectives", label: "Objectifs & Actions" },
    { key: "localities", label: "Localités & Bailleurs" },
    { key: "gallery", label: `Photos terrain (${photos.length})` },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[var(--color-brand-violet-deep)] py-[var(--section-py)] text-[var(--color-ink-on-dark)]"
    >
      {/* Halo ambiant discret */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[var(--color-brand-orange)]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-20 h-96 w-96 rounded-full bg-[var(--color-brand-violet)]/35 blur-3xl"
      />

      <div className="container-institutional relative">
        {/* En-tête projet */}
        <div data-askai-stagger className="max-w-4xl">
          <div className="inline-flex flex-wrap items-center gap-3">
            <span className="rounded-[var(--radius-pill)] bg-[var(--color-brand-orange)] px-3.5 py-1 font-display text-xs font-extrabold tracking-wider text-white uppercase">
              Projet à la une
            </span>
            <span className="rounded-[var(--radius-pill)] border border-[var(--color-border-on-dark)] bg-white/10 px-3.5 py-1 text-xs font-semibold text-[var(--color-ink-on-dark-muted)]">
              {project.projectStateLabel}
            </span>
          </div>
          <h2 className="text-h2 mt-4 font-extrabold text-white">
            {project.title}.
          </h2>
        </div>

        {/* Bandeau indicateurs chiffrés animés propres au projet ASKAÏ */}
        <div
          data-askai-stagger
          className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          <div className="rounded-[var(--radius-card)] border border-[var(--color-border-on-dark)] bg-white/6 p-5 backdrop-blur-xs">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-ink-on-dark-muted)]">
              Durée prévue
            </p>
            <p
              data-count-target="18"
              data-count-suffix=" mois"
              className="mt-2 font-display text-3xl font-extrabold text-[var(--color-brand-orange-on-dark)]"
            >
              18 mois
            </p>
            <p className="mt-1 text-sm text-[var(--color-ink-on-dark-muted)]">
              {project.startDate} – {project.endDate}
            </p>
          </div>

          <div className="rounded-[var(--radius-card)] border border-[var(--color-border-on-dark)] bg-white/6 p-5 backdrop-blur-xs">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-ink-on-dark-muted)]">
              Associations accompagnées
            </p>
            <p
              data-count-target="18"
              className="mt-2 font-display text-3xl font-extrabold text-[var(--color-brand-orange-on-dark)]"
            >
              18
            </p>
            <p className="mt-1 text-sm text-[var(--color-ink-on-dark-muted)]">
              9 associations de jeunes · 9 de femmes
            </p>
          </div>

          <div className="rounded-[var(--radius-card)] border border-[var(--color-border-on-dark)] bg-white/6 p-5 backdrop-blur-xs">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-ink-on-dark-muted)]">
              Cohésion sociale
            </p>
            <p
              data-count-target="54"
              className="mt-2 font-display text-3xl font-extrabold text-[var(--color-brand-orange-on-dark)]"
            >
              54
            </p>
            <p className="mt-1 text-sm text-[var(--color-ink-on-dark-muted)]">
              initiatives locales prévues
            </p>
          </div>

          <div className="rounded-[var(--radius-card)] border border-[var(--color-border-on-dark)] bg-white/6 p-5 backdrop-blur-xs">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-ink-on-dark-muted)]">
              Zones ciblées
            </p>
            <p
              data-count-target="3"
              className="mt-2 font-display text-3xl font-extrabold text-[var(--color-brand-orange-on-dark)]"
            >
              3
            </p>
            <p className="mt-1 text-sm text-[var(--color-ink-on-dark-muted)]">
              {project.localities.join(", ")}
            </p>
          </div>
        </div>

        {/* Corps interactif à onglets + Galerie photo ASKAÏ */}
        <div
          data-askai-stagger
          className="mt-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-10"
        >
          <div className="lg:col-span-6">
            {/* Onglets interactifs */}
            <div
              role="tablist"
              aria-label="Sections du projet ASKAÏ"
              className="flex flex-wrap gap-2 border-b border-[var(--color-border-on-dark)] pb-4"
            >
              {tabs.map((tab) => {
                const selected = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveTab(tab.key)}
                    className={`rounded-[var(--radius-pill)] px-4 py-2 text-sm font-semibold transition-all ${
                      selected
                        ? "bg-[var(--color-brand-orange)] text-white shadow-sm"
                        : "bg-white/8 text-[var(--color-ink-on-dark-muted)] hover:bg-white/15 hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 min-h-[240px]">
              {activeTab === "overview" && (
                <div className="space-y-4">
                  <p className="text-base leading-relaxed text-[var(--color-ink-on-dark)] md:text-[1.0625rem]">
                    {project.detailedDescription}
                  </p>
                  <div className="flex flex-wrap gap-4 pt-2 text-sm text-[var(--color-ink-on-dark-muted)]">
                    <span className="inline-flex items-center gap-2">
                      <Shield
                        className="h-4 w-4 text-[var(--color-brand-orange-on-dark)]"
                        aria-hidden="true"
                      />
                      <span>Objectif : prévention de l&apos;extrémisme violent</span>
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <Calendar
                        className="h-4 w-4 text-[var(--color-brand-orange-on-dark)]"
                        aria-hidden="true"
                      />
                      <span>
                        {project.startDate} à {project.endDate}
                      </span>
                    </span>
                  </div>
                </div>
              )}

              {activeTab === "objectives" && (
                <div className="space-y-5">
                  <div>
                    <h3 className="font-display text-base font-bold text-[var(--color-brand-orange-on-dark)]">
                      Objectifs spécifiques
                    </h3>
                    <ul className="mt-3 space-y-2.5 text-base text-[var(--color-ink-on-dark-muted)]">
                      {project.objectives.map((obj) => (
                        <li key={obj} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="mt-1 h-4 w-4 shrink-0 text-[var(--color-brand-orange-on-dark)]"
                            aria-hidden="true"
                          />
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-[var(--color-brand-orange-on-dark)]">
                      Axes d&apos;intervention
                    </h3>
                    <ul className="mt-2 space-y-2 text-sm text-[var(--color-ink-on-dark-muted)]">
                      {project.interventions.map((item) => (
                        <li
                          key={item}
                          className="rounded-[var(--radius-control)] border border-[var(--color-border-on-dark)] bg-white/5 px-4 py-2.5"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === "localities" && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-display text-base font-bold text-[var(--color-brand-orange-on-dark)]">
                      Localités d&apos;intervention
                    </h3>
                    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {project.localities.map((loc) => (
                        <div
                          key={loc}
                          className="flex items-center gap-2 rounded-[var(--radius-control)] border border-[var(--color-border-on-dark)] bg-white/8 px-4 py-3 text-sm font-bold text-white"
                        >
                          <MapPin
                            className="h-4 w-4 shrink-0 text-[var(--color-brand-orange-on-dark)]"
                            aria-hidden="true"
                          />
                          <span>{loc}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-[var(--color-brand-orange-on-dark)]">
                      Bailleurs et partenaires mentionnés
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      {[...project.donors, ...project.partners].map((org) => (
                        <span
                          key={org}
                          className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] border border-[var(--color-border-on-dark)] bg-white/10 px-4 py-1.5 text-sm font-semibold text-white"
                        >
                          <Users
                            className="h-3.5 w-3.5 text-[var(--color-brand-orange-on-dark)]"
                            aria-hidden="true"
                          />
                          <span>{org}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "gallery" && (
                <div className="space-y-4">
                  <p className="text-sm text-[var(--color-ink-on-dark-muted)]">
                    Sélectionnez une vignette pour afficher l&apos;image terrain
                    correspondante :
                  </p>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {photos.map((photo, idx) => (
                      <button
                        key={photo.src}
                        type="button"
                        onClick={() => setActivePhotoIndex(idx)}
                        className={`relative aspect-[4/3] overflow-hidden rounded-[var(--radius-control)] border-2 transition-all ${
                          idx === activePhotoIndex
                            ? "border-[var(--color-brand-orange)] scale-[1.02]"
                            : "border-transparent opacity-75 hover:opacity-100"
                        }`}
                      >
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          sizes="160px"
                          className="object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={`/projets/${project.slug}`}
                className="afy-action-btn group inline-flex min-h-[48px] items-center gap-2.5 rounded-[var(--radius-pill)] bg-[var(--color-brand-orange)] px-6 py-3 font-display text-sm font-bold text-white hover:bg-[var(--color-brand-orange-hover)]"
              >
                <span>Découvrir le projet ASKAÏ</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/projets"
                className="inline-flex min-h-[48px] items-center rounded-[var(--radius-pill)] border border-[var(--color-border-on-dark)] px-5 py-3 font-display text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Tous les projets
              </Link>
            </div>
          </div>

          {/* Cadre photo terrain ASKAÏ */}
          <div className="lg:col-span-6">
            {currentPhoto && (
              <figure className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border-on-dark)] bg-[var(--color-surface-dark)] shadow-[var(--shadow-elevated)]">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    key={currentPhoto.src}
                    src={currentPhoto.src}
                    alt={currentPhoto.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-4 border-t border-[var(--color-border-on-dark)] bg-[#1d0527] px-5 py-3.5 text-sm text-[var(--color-ink-on-dark-muted)]">
                  <span>{currentPhoto.caption}</span>
                  {photos.length > 1 && (
                    <span className="shrink-0 font-display text-xs font-bold text-[var(--color-brand-orange-on-dark)]">
                      {activePhotoIndex + 1} / {photos.length}
                    </span>
                  )}
                </figcaption>
              </figure>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

