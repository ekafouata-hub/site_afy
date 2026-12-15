import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, CheckCircle2, MapPin, Users } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/EditorialPrimitives";
import { cmsRepository } from "@/lib/cms/repository";
import {
  buildBreadcrumbJsonLd,
  buildProjectJsonLd,
} from "@/lib/seo/structured-data";

export async function generateStaticParams() {
  return cmsRepository
    .getProjects({ includeDrafts: false })
    .map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = cmsRepository.getProjectBySlug(slug);
  if (!project) return { title: "Projet introuvable" };

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projets/${project.slug}` },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = cmsRepository.getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  const allDomains = cmsRepository.getDomains();
  const linkedDomains = allDomains.filter((d) =>
    project.domainSlugs.includes(d.slug)
  );

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Accueil", path: "/" },
    { name: "Nos projets", path: "/projets" },
    { name: project.acronym || project.title, path: `/projets/${project.slug}` },
  ]);

  const projectJsonLd = buildProjectJsonLd(project);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd) }}
      />

      {/* En-tête du projet */}
      <section className="border-b border-[var(--color-border-on-dark)] bg-[var(--color-brand-violet-deep)] py-14 text-white md:py-20">
        <div className="container-institutional">
          <Breadcrumbs
            tone="dark"
            items={[
              { label: "Accueil", href: "/" },
              { label: "Nos projets", href: "/projets" },
              { label: project.acronym || project.title },
            ]}
          />

          <div className="max-w-4xl">
            <span className="inline-flex rounded-[var(--radius-pill)] border border-[var(--color-border-on-dark)] bg-white/10 px-3.5 py-1 text-xs font-semibold text-[var(--color-brand-orange-on-dark)]">
              {project.projectStateLabel}
            </span>
            <h1 className="text-h1 mt-4 font-extrabold text-white">
              {project.title}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[var(--color-ink-on-dark-muted)] md:text-lg">
              {project.summary}
            </p>
          </div>
        </div>
      </section>

      {/* Corps du projet */}
      <section className="bg-[var(--color-surface-warm)] py-[var(--section-py)]">
        <div className="container-institutional">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Colonne principale */}
            <div className="space-y-10 lg:col-span-8">
              {project.heroImagePath && (
                <figure className="overflow-hidden rounded-[var(--radius-editorial)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)]">
                  <div className="relative aspect-[16/9] w-full">
                    <Image
                      src={project.heroImagePath}
                      alt={project.heroImageAlt || project.title}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 65vw"
                      className="object-cover"
                    />
                  </div>
                  {project.heroImageCaption && (
                    <figcaption className="border-t border-[var(--color-border-neutral)] px-5 py-3 text-xs text-[var(--color-ink-muted)]">
                      {project.heroImageCaption}
                    </figcaption>
                  )}
                </figure>
              )}

              <div>
                <h2 className="text-h3 font-bold text-[var(--color-ink-charcoal)]">
                  Présentation du projet
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-secondary)]">
                  {project.detailedDescription}
                </p>
              </div>

              {project.objectives.length > 0 && (
                <div>
                  <h2 className="text-h3 font-bold text-[var(--color-ink-charcoal)]">
                    Objectifs
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {project.objectives.map((obj) => (
                      <li
                        key={obj}
                        className="flex items-start gap-3 text-base text-[var(--color-ink-secondary)]"
                      >
                        <CheckCircle2
                          className="mt-1 h-4 w-4 shrink-0 text-[var(--color-brand-orange-accessible)]"
                          aria-hidden="true"
                        />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.interventions.length > 0 && (
                <div>
                  <h2 className="text-h3 font-bold text-[var(--color-ink-charcoal)]">
                    Modalités d&apos;intervention prévues
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {project.interventions.map((item) => (
                      <li
                        key={item}
                        className="rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] p-4 text-sm leading-relaxed text-[var(--color-ink-secondary)]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.galleryImages.length > 1 && (
                <div>
                  <h2 className="text-h3 font-bold text-[var(--color-ink-charcoal)]">
                    Contexte territorial (illustrations documentaires)
                  </h2>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    {project.galleryImages.map((img) => (
                      <figure
                        key={img.src}
                        className="overflow-hidden rounded-[var(--radius-editorial)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)]"
                      >
                        <div className="relative aspect-[4/3] w-full">
                          <Image
                            src={img.src}
                            alt={img.alt}
                            fill
                            sizes="(max-width: 640px) 100vw, 33vw"
                            className="object-cover"
                          />
                        </div>
                        <figcaption className="px-4 py-2.5 text-xs text-[var(--color-ink-muted)]">
                          {img.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Colonne Fiche technique */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] p-6">
                <h2 className="font-display text-base font-bold text-[var(--color-ink-charcoal)]">
                  Fiche signalétique
                </h2>

                <dl className="mt-5 space-y-4 text-sm">
                  {project.duration && (
                    <div className="flex items-start gap-3">
                      <Calendar
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brand-orange-accessible)]"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="text-xs text-[var(--color-ink-muted)]">
                          Durée et période
                        </dt>
                        <dd className="mt-0.5 font-semibold text-[var(--color-ink-charcoal)]">
                          {project.duration} ({project.startDate} –{" "}
                          {project.endDate})
                        </dd>
                      </div>
                    </div>
                  )}

                  {project.localities.length > 0 && (
                    <div className="flex items-start gap-3">
                      <MapPin
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brand-orange-accessible)]"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="text-xs text-[var(--color-ink-muted)]">
                          Localités d&apos;intervention
                        </dt>
                        <dd className="mt-0.5 font-semibold text-[var(--color-ink-charcoal)]">
                          {project.localities.join(", ")}
                        </dd>
                      </div>
                    </div>
                  )}

                  {project.beneficiarySummary && (
                    <div className="flex items-start gap-3">
                      <Users
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brand-orange-accessible)]"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="text-xs text-[var(--color-ink-muted)]">
                          Organisations accompagnées
                        </dt>
                        <dd className="mt-0.5 text-[var(--color-ink-secondary)]">
                          {project.beneficiarySummary}
                        </dd>
                      </div>
                    </div>
                  )}
                </dl>

                {project.indicators.length > 0 && (
                  <div className="mt-6 border-t border-[var(--color-border-neutral)] pt-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-ink-muted)]">
                      Indicateurs propres au projet
                    </p>
                    <dl className="mt-3 space-y-3">
                      {project.indicators.map((ind) => (
                        <div
                          key={ind.label}
                          className="flex items-baseline justify-between gap-4"
                        >
                          <dt className="text-xs text-[var(--color-ink-muted)]">
                            {ind.label}
                          </dt>
                          <dd className="font-display text-base font-extrabold text-[var(--color-brand-violet-deep)]">
                            {ind.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}

                {project.donors.length > 0 && (
                  <div className="mt-6 border-t border-[var(--color-border-neutral)] pt-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-ink-muted)]">
                      Bailleurs mentionnés
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {project.donors.map((d) => (
                        <span
                          key={d}
                          className="rounded-[var(--radius-editorial)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-warm)] px-3 py-1 text-xs font-semibold text-[var(--color-ink-charcoal)]"
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {linkedDomains.length > 0 && (
                  <div className="mt-6 border-t border-[var(--color-border-neutral)] pt-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-ink-muted)]">
                      Domaines liés
                    </p>
                    <ul className="mt-2.5 space-y-1.5">
                      {linkedDomains.map((d) => (
                        <li key={d.id}>
                          <Link
                            href={`/domaines#${d.slug}`}
                            className="text-xs font-semibold text-[var(--color-brand-violet)] hover:underline"
                          >
                            {d.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <Link
                href="/projets"
                className="inline-flex items-center gap-2 font-display text-sm font-semibold text-[var(--color-brand-violet)] hover:text-[var(--color-brand-orange-accessible)]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Retour au catalogue des projets</span>
              </Link>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

