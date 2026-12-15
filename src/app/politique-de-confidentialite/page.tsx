import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/EditorialPrimitives";
import { organizationProfile } from "@/data/organization";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Proposition de politique de confidentialité et de protection des données personnelles pour le site d'Action For Youth Rights (AFY).",
  alternates: { canonical: "/politique-de-confidentialite" },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-[var(--color-surface-warm)] py-14 md:py-20">
      <div className="container-institutional">
        <Breadcrumbs
          items={[
            { label: "Accueil", href: "/" },
            { label: "Politique de confidentialité" },
          ]}
        />

        <div className="reading-measure space-y-7">
          <div>
            <p className="eyebrow-label text-[var(--color-brand-orange-accessible)]">
              Protection des données
            </p>
            <h1 className="text-h1 mt-3 font-extrabold text-[var(--color-ink-charcoal)]">
              Politique de confidentialité
            </h1>
          </div>

          <div
            role="note"
            className="rounded-[var(--radius-card)] border border-[var(--color-border-strong)] bg-[var(--color-status-warning-bg)] p-4 text-xs leading-relaxed text-[var(--color-status-warning)]"
          >
            <strong>Avertissement :</strong> Le texte ci-dessous constitue une
            proposition préparatoire à faire relire et valider juridiquement par
            Action For Youth Rights (AFY) avant la mise en ligne définitive,
            notamment au regard de la législation béninoise sur la protection
            des données à caractère personnel (Livre V du Code du numérique du
            Bénin / APDP).
          </div>

          <section className="space-y-2 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
            <h2 className="font-display text-lg font-bold text-[var(--color-ink-charcoal)]">
              1. Responsable du traitement
            </h2>
            <p>
              Les données collectées via les formulaires de contact, de
              partenariat et de bénévolat sont destinées exclusivement à{" "}
              {organizationProfile.fullName}, dont le siège est situé à{" "}
              {organizationProfile.headquarters}.
            </p>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
            <h2 className="font-display text-lg font-bold text-[var(--color-ink-charcoal)]">
              2. Finalités et minimisation des données
            </h2>
            <p>
              Les informations saisies sont utilisées uniquement pour répondre à
              vos messages, étudier les propositions de partenariat ou examiner
              les candidatures de bénévolat. Aucune donnée n&apos;est cédée,
              vendue ou exploitée à des fins commerciales.
            </p>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
            <h2 className="font-display text-lg font-bold text-[var(--color-ink-charcoal)]">
              3. Vos droits et contact
            </h2>
            <p>
              Vous disposez d&apos;un droit d&apos;accès, de rectification,
              d&apos;opposition et de suppression concernant vos données
              personnelles. Pour exercer ces droits, écrivez à{" "}
              <a
                href={`mailto:${organizationProfile.email}`}
                className="font-semibold text-[var(--color-brand-violet)] underline"
              >
                {organizationProfile.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}

