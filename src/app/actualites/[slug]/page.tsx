import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/EditorialPrimitives";
import { cmsRepository } from "@/lib/cms/repository";
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
} from "@/lib/seo/structured-data";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await cmsRepository.getNewsBySlug(slug);
  if (!article) return { title: "Publication introuvable" };

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/actualites/${article.slug}` },
  };
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await cmsRepository.getNewsBySlug(slug);
  if (!article) {
    notFound();
  }

  const allArticles = (await cmsRepository.getNewsArticles())
    .filter((a) => a.slug !== article.slug)
    .slice(0, 2);

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Accueil", path: "/" },
    { name: "Actualités", path: "/actualites" },
    { name: article.title, path: `/actualites/${article.slug}` },
  ]);

  const articleJsonLd = buildArticleJsonLd(article);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <article className="bg-[var(--color-surface-warm)] py-14 md:py-20">
        <div className="container-institutional">
          <Breadcrumbs
            items={[
              { label: "Accueil", href: "/" },
              { label: "Actualités", href: "/actualites" },
              { label: article.title },
            ]}
          />

          <header className="reading-measure">
            <p className="eyebrow-label text-[var(--color-brand-orange-accessible)]">
              {article.category}
            </p>
            <h1 className="text-h1 mt-3 font-extrabold text-[var(--color-ink-charcoal)]">
              {article.title}
            </h1>
            <div className="mt-4 flex flex-wrap gap-4 text-xs text-[var(--color-ink-muted)]">
              {article.publishedAt && (
                <time dateTime={article.publishedAt}>
                  Publié le {article.publishedAt}
                </time>
              )}
              {article.author && <span>Par {article.author}</span>}
            </div>
          </header>

          <div className="reading-measure mt-8 space-y-5 text-base leading-relaxed text-[var(--color-ink-secondary)]">
            {article.coverImagePath && (
              <figure className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={article.coverImagePath}
                  alt={article.coverImageAlt || article.title}
                  className="max-h-[480px] w-full object-cover"
                />
                {article.coverImageAlt && article.coverImageAlt !== article.title && (
                  <figcaption className="border-t border-[var(--color-border-neutral)] px-4 py-2.5 text-xs text-[var(--color-ink-muted)]">
                    {article.coverImageAlt}
                  </figcaption>
                )}
              </figure>
            )}
            {article.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          {allArticles.length > 0 && (
            <aside className="mt-14 border-t border-[var(--color-border-neutral)] pt-8">
              <h2 className="font-display text-lg font-bold text-[var(--color-ink-charcoal)]">
                Articles associés
              </h2>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {allArticles.map((related) => (
                  <Link
                    key={related.id}
                    href={`/actualites/${related.slug}`}
                    className="rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] p-5 hover:border-[var(--color-brand-violet)]"
                  >
                    <p className="text-xs font-semibold text-[var(--color-brand-orange-accessible)]">
                      {related.category}
                    </p>
                    <p className="mt-1 font-display text-base font-bold text-[var(--color-ink-charcoal)]">
                      {related.title}
                    </p>
                  </Link>
                ))}
              </div>
            </aside>
          )}

          <div className="mt-10">
            <Link
              href="/actualites"
              className="inline-flex items-center gap-2 font-display text-sm font-semibold text-[var(--color-brand-violet)]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Retour aux actualités</span>
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}

