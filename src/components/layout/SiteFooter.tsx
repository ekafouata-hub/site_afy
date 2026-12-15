import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, MessageSquare, LogIn } from "lucide-react";
import { AfyLogo } from "@/components/brand/AfyLogo";
import { organizationProfile } from "@/data/organization";
import { navigationLinks } from "@/data/site-config";

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--color-border-on-dark)] bg-[var(--color-brand-violet-deep)] text-[var(--color-ink-on-dark)]">
      <div className="container-institutional py-10 md:py-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Colonne Identité institutionnelle */}
          <div className="lg:col-span-5">
            <AfyLogo variant="dark" size="sm" />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--color-ink-on-dark-muted)]">
              ONG béninoise à but non lucratif, apolitique et laïque, créée le{" "}
              {organizationProfile.createdAtDisplay} pour promouvoir et défendre
              les droits des jeunes, des enfants et des femmes.
            </p>
            <div className="mt-4 inline-flex flex-wrap items-center gap-x-4 gap-y-1 border-l-2 border-[var(--color-brand-orange-on-dark)] pl-3 text-xs text-[var(--color-ink-on-dark-muted)]">
              <span>{organizationProfile.registrationCurrent}</span>
            </div>
          </div>

          {/* Navigation principale */}
          <div className="sm:col-span-1 lg:col-span-3">
            <h2 className="eyebrow-label text-xs text-[var(--color-brand-orange-on-dark)]">
              Navigation
            </h2>
            <ul className="mt-3.5 space-y-2 text-sm">
              {navigationLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[var(--color-ink-on-dark)] transition-colors hover:text-[var(--color-brand-orange-on-dark)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/galerie"
                  className="text-[var(--color-ink-on-dark)] transition-colors hover:text-[var(--color-brand-orange-on-dark)]"
                >
                  Galerie
                </Link>
              </li>
              <li>
                <Link
                  href="/s-engager"
                  className="text-[var(--color-ink-on-dark)] transition-colors hover:text-[var(--color-brand-orange-on-dark)]"
                >
                  S&apos;engager
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-[var(--color-ink-on-dark)] transition-colors hover:text-[var(--color-brand-orange-on-dark)]"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Coordonnées & Réseaux */}
          <div className="lg:col-span-4">
            <h2 className="eyebrow-label text-xs text-[var(--color-brand-orange-on-dark)]">
              Coordonnées
            </h2>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[var(--color-ink-on-dark-muted)]">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brand-orange-on-dark)]"
                  aria-hidden="true"
                />
                <span>{organizationProfile.headquarters}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail
                  className="h-4 w-4 shrink-0 text-[var(--color-brand-orange-on-dark)]"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${organizationProfile.email}`}
                  className="text-[var(--color-ink-on-dark)] underline-offset-4 hover:underline"
                >
                  {organizationProfile.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-[var(--color-brand-orange-on-dark)]"
                  aria-hidden="true"
                />
                <a
                  href={organizationProfile.phoneHref}
                  className="text-[var(--color-ink-on-dark)] underline-offset-4 hover:underline"
                >
                  {organizationProfile.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageSquare
                  className="h-4 w-4 shrink-0 text-[var(--color-brand-orange-on-dark)]"
                  aria-hidden="true"
                />
                <a
                  href={organizationProfile.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--color-ink-on-dark)] underline-offset-4 hover:underline"
                >
                  Écrire sur WhatsApp
                </a>
              </li>
            </ul>

            <div className="mt-4 border-t border-[var(--color-border-on-dark)] pt-3 text-xs text-[var(--color-ink-on-dark-muted)]">
              <p className="font-medium text-[var(--color-ink-on-dark)]">
                Présence sociale : {organizationProfile.socialHandleLabel}
              </p>
              <p className="mt-0.5">
                Liens directs vers les comptes officiels en cours de rattachement.
              </p>
            </div>
          </div>
        </div>

        {/* Séparateur bas de page */}
        <div className="mt-8 flex flex-col gap-4 border-t border-[var(--color-border-on-dark)] pt-5 text-xs text-[var(--color-ink-on-dark-muted)] md:flex-row md:items-center md:justify-between">
          <p>
            © {currentYear} {organizationProfile.fullName} — «{" "}
            {organizationProfile.motto} ».
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link
              href="/mentions-legales"
              className="transition-colors hover:text-white"
            >
              Mentions légales
            </Link>
            <Link
              href="/politique-de-confidentialite"
              className="transition-colors hover:text-white"
            >
              Politique de confidentialité
            </Link>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] border border-[var(--color-border-on-dark)] bg-white/10 px-3.5 py-1.5 font-display text-xs font-bold text-white transition-colors hover:border-[var(--color-brand-orange-on-dark)] hover:bg-[var(--color-brand-orange)]"
            >
              <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Se connecter</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
