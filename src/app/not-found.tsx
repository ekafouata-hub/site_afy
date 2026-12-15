import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="container-institutional py-24 md:py-32">
      <div className="max-w-xl">
        <p className="eyebrow-label text-[var(--color-brand-orange-accessible)]">
          Erreur 404
        </p>
        <h1 className="text-h1 mt-3 font-bold text-[var(--color-ink-charcoal)]">
          Cette page est introuvable.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-muted)]">
          L&apos;adresse demandée n&apos;existe pas ou a été déplacée. Vous
          pouvez revenir à la page d&apos;accueil ou consulter nos projets et
          domaines d&apos;intervention.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] bg-[var(--color-brand-violet-deep)] px-5 py-2.5 font-display text-sm font-semibold text-white transition-colors hover:bg-[var(--color-brand-violet)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Retour à l&apos;accueil</span>
          </Link>
          <Link
            href="/projets"
            className="inline-flex items-center rounded-[var(--radius-pill)] border border-[var(--color-border-strong)] px-5 py-2.5 font-display text-sm font-semibold text-[var(--color-ink-charcoal)] transition-colors hover:bg-[var(--color-surface-soft)]"
          >
            Voir nos projets
          </Link>
        </div>
      </div>
    </section>
  );
}

