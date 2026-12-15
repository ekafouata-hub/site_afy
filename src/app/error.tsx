"use client";

import React, { useEffect } from "react";
import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("AFY runtime error:", error);
  }, [error]);

  return (
    <section className="container-institutional py-24 md:py-32">
      <div className="max-w-xl rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] p-8">
        <p className="eyebrow-label text-[var(--color-status-error)]">
          Incident technique
        </p>
        <h1 className="text-h2 mt-3 font-bold text-[var(--color-ink-charcoal)]">
          Une erreur inattendue est survenue.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
          Le chargement de cette ressource n&apos;a pas pu aboutir. Vous pouvez
          réessayer ou revenir à la page d&apos;accueil.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="rounded-[var(--radius-pill)] bg-[var(--color-brand-orange)] px-5 py-2.5 font-display text-sm font-semibold text-white transition-colors hover:bg-[var(--color-brand-orange-hover)]"
          >
            Réessayer
          </button>
          <Link
            href="/"
            className="rounded-[var(--radius-pill)] border border-[var(--color-border-strong)] px-5 py-2.5 font-display text-sm font-semibold text-[var(--color-ink-charcoal)] transition-colors hover:bg-[var(--color-surface-soft)]"
          >
            Accueil
          </Link>
        </div>
      </div>
    </section>
  );
}

