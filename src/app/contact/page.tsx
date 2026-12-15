import type { Metadata } from "next";
import { Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { Breadcrumbs, SectionHeading } from "@/components/ui/EditorialPrimitives";
import { ContactForm } from "@/components/forms/ContactForm";
import { cmsRepository } from "@/lib/cms/repository";
import { buildBreadcrumbJsonLd } from "@/lib/seo/structured-data";

export const metadata: Metadata = {
  title: "Contact — Action For Youth Rights (Parakou, Bénin)",
  description:
    "Contactez Action For Youth Rights (AFY) à Parakou, Bénin : adresse du siège, email officiel, téléphone, WhatsApp et formulaire sécurisé.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const org = cmsRepository.getOrganization();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Accueil", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-[var(--color-border-neutral)] bg-[var(--color-surface-warm)] py-14 md:py-20">
        <div className="container-institutional">
          <Breadcrumbs
            items={[{ label: "Accueil", href: "/" }, { label: "Contact" }]}
          />
          <SectionHeading
            eyebrow="Entrer en relation"
            title="Contacter Action For Youth Rights."
            description="Notre siège est situé à Parakou, en République du Bénin. Écrivez-nous pour toute demande d'information, de plaidoyer, de partenariat ou d'engagement."
          />
        </div>
      </section>

      <section className="bg-[var(--color-surface-card)] py-[var(--section-py)]">
        <div className="container-institutional">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Coordonnées officielles */}
            <aside className="space-y-6 lg:col-span-5">
              <div className="rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-warm)] p-6 md:p-8">
                <h2 className="font-display text-lg font-bold text-[var(--color-ink-charcoal)]">
                  Coordonnées officielles
                </h2>

                <dl className="mt-6 space-y-5 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-brand-orange-accessible)]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--color-ink-muted)]">
                        Siège social
                      </dt>
                      <dd className="mt-1 font-medium text-[var(--color-ink-charcoal)]">
                        {org.headquarters}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail
                      className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-brand-orange-accessible)]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--color-ink-muted)]">
                        Email
                      </dt>
                      <dd className="mt-1">
                        <a
                          href={`mailto:${org.email}`}
                          className="font-semibold text-[var(--color-brand-violet)] underline-offset-4 hover:underline"
                        >
                          {org.email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone
                      className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-brand-orange-accessible)]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--color-ink-muted)]">
                        Téléphone
                      </dt>
                      <dd className="mt-1">
                        <a
                          href={org.phoneHref}
                          className="font-semibold text-[var(--color-ink-charcoal)] hover:underline"
                        >
                          {org.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MessageSquare
                      className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-brand-orange-accessible)]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--color-ink-muted)]">
                        WhatsApp
                      </dt>
                      <dd className="mt-1.5">
                        <a
                          href={org.whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center rounded-[var(--radius-pill)] border border-[var(--color-border-strong)] bg-[var(--color-surface-card)] px-4 py-1.5 text-xs font-semibold text-[var(--color-ink-charcoal)] transition-colors hover:border-[var(--color-brand-violet)]"
                        >
                          Ouvrir une conversation WhatsApp ({org.phoneDisplay})
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>
            </aside>

            {/* Formulaire */}
            <div className="rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] p-6 shadow-[var(--shadow-subtle)] md:p-8 lg:col-span-7">
              <h2 className="font-display text-xl font-bold text-[var(--color-ink-charcoal)]">
                Envoyer un message à AFY
              </h2>
              <p className="mt-1.5 mb-6 text-sm text-[var(--color-ink-muted)]">
                Toutes les demandes transmises sont traitées avec confidentialité.
              </p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

