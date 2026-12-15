"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search, ArrowRight, Newspaper } from "lucide-react";
import type { NewsArticle, NewsCategory } from "@/types/cms";

const CATEGORIES: ("Toutes" | NewsCategory)[] = [
  "Toutes",
  "Actualité institutionnelle",
  "Activité de terrain",
  "Campagne",
  "Événement",
  "Publication",
  "Annonce",
];

const PAGE_SIZE = 6;

export function NewsExplorer({
  articles,
  moduleEnabled,
}: {
  articles: NewsArticle[];
  moduleEnabled: boolean;
}) {
  const [selectedCategory, setSelectedCategory] = useState<
    "Toutes" | NewsCategory
  >("Toutes");
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articles.filter((article) => {
      const matchCategory =
        selectedCategory === "Toutes" || article.category === selectedCategory;
      const matchQuery =
        q.length === 0 ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q);
      return matchCategory && matchQuery;
    });
  }, [articles, selectedCategory, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  if (!moduleEnabled && articles.length === 0) {
    return (
      <div className="rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] p-8 md:p-12">
        <div className="max-w-2xl">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-control)] bg-[var(--color-brand-violet-soft)] text-[var(--color-brand-violet)]">
            <Newspaper className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="text-h3 mt-5 font-bold text-[var(--color-ink-charcoal)]">
            Aucune publication disponible pour le moment
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-muted)]">
            Le module éditorial d&apos;Action For Youth Rights est prêt à
            accueillir les communiqués, comptes rendus d&apos;activités et
            publications institutionnelles dès leur validation par
            l&apos;organisation.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/projets"
              className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] bg-[var(--color-brand-orange)] px-5 py-2.5 font-display text-sm font-semibold text-white hover:bg-[var(--color-brand-orange-hover)]"
            >
              <span>Découvrir nos projets</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center rounded-[var(--radius-pill)] border border-[var(--color-border-strong)] px-5 py-2.5 font-display text-sm font-semibold text-[var(--color-ink-charcoal)] hover:bg-[var(--color-surface-soft)]"
            >
              Contacter l&apos;équipe
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Barre de recherche & filtres */}
      <div className="flex flex-col gap-5 rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] p-5 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrer par catégorie">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setPage(1);
                }}
                aria-pressed={active}
                className={`rounded-[var(--radius-pill)] px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-[var(--color-brand-violet-deep)] text-white"
                    : "bg-[var(--color-surface-warm)] text-[var(--color-ink-secondary)] hover:bg-[var(--color-surface-soft)]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <label htmlFor="news-search" className="sr-only">
            Rechercher une actualité
          </label>
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-ink-muted)]"
            aria-hidden="true"
          />
          <input
            id="news-search"
            type="search"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Rechercher une publication..."
            className="h-10 w-full rounded-[var(--radius-control)] border border-[var(--color-border-strong)] bg-[var(--color-surface-warm)] pl-10 pr-3 text-sm text-[var(--color-ink-charcoal)] placeholder:text-[var(--color-ink-muted)]"
          />
        </div>
      </div>

      {/* Résultats ou état vide */}
      {paginated.length === 0 ? (
        <div className="mt-8 rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] p-8 text-center">
          <p className="font-display text-base font-bold text-[var(--color-ink-charcoal)]">
            Aucun article publié ne correspond à votre recherche.
          </p>
          <p className="mt-2 text-sm text-[var(--color-ink-muted)]">
            Consultez le catalogue des projets en cours pour suivre les
            initiatives d&apos;AFY.
          </p>
          <div className="mt-5">
            <Link
              href="/projets"
              className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] bg-[var(--color-brand-violet-deep)] px-5 py-2 font-display text-sm font-semibold text-white"
            >
              <span>Voir nos projets</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      ) : (
        <>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {paginated.map((article) => (
              <article
                key={article.id}
                className="group flex flex-col justify-between overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] shadow-[var(--shadow-subtle)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-brand-violet)] hover:shadow-[var(--shadow-elevated)]"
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
                    <div className="flex items-center justify-between gap-2 text-xs">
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
                    <h2 className="mt-3 font-display text-xl font-bold leading-snug text-[var(--color-ink-charcoal)]">
                      <Link
                        href={`/actualites/${article.slug}`}
                        className="hover:text-[var(--color-brand-violet)]"
                      >
                        {article.title}
                      </Link>
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                      {article.excerpt}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-[var(--color-border-neutral)] px-6 py-4">
                  <Link
                    href={`/actualites/${article.slug}`}
                    className="inline-flex items-center gap-1.5 font-display text-xs font-bold text-[var(--color-brand-violet)] hover:text-[var(--color-brand-orange-accessible)]"
                  >
                    <span>Lire l&apos;article</span>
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

          {totalPages > 1 && (
            <nav
              aria-label="Pagination des actualités"
              className="mt-8 flex items-center justify-center gap-2"
            >
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="rounded-[var(--radius-control)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] px-4 py-2 text-sm font-medium disabled:opacity-40"
              >
                Précédent
              </button>
              <span className="px-3 text-sm text-[var(--color-ink-muted)]">
                Page {page} sur {totalPages}
              </span>
              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="rounded-[var(--radius-control)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] px-4 py-2 text-sm font-medium disabled:opacity-40"
              >
                Suivant
              </button>
            </nav>
          )}
        </>
      )}
    </div>
  );
}

