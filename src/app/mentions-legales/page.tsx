import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/EditorialPrimitives";
import { organizationProfile } from "@/data/organization";

export const metadata: Metadata = {
  title: "Mentions légales",
  description:
    "Informations institutionnelles et légales du site officiel d'Action For Youth Rights (AFY).",
  alternates: { canonical: "/mentions-legales" },
};

export default function LegalNoticePage() {
  return (
    <section className="bg-[var(--color-surface-warm)] py-14 md:py-20">
      <div className="container-institutional">
        <Breadcrumbs
          items={[
            { label: "Accueil", href: "/" },
            { label: "Mentions légales" },
          ]}
        />
        <div className="reading-measure space-y-8">
          <div>
            <p className="eyebrow-label text-[var(--color-brand-orange-accessible)]">
              Informations réglementaires
            </p>
            <h1 className="text-h1 mt-3 font-extrabold text-[var(--color-ink-charcoal)]">
              Mentions légales
            </h1>
          </div>

          <section className="space-y-2 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
            <h2 className="font-display text-lg font-bold text-[var(--color-ink-charcoal)]">
              1. Éditeur du site
            </h2>
            <p>
              <strong>Dénomination :</strong> {organizationProfile.fullName}
            </p>
            <p>
              <strong>Statut :</strong>{" "}
              {organizationProfile.legalNature.join(", ")}, créée le{" "}
              {organizationProfile.createdAtDisplay}.
            </p>
            <p>
              <strong>Enregistrement / Mise en conformité :</strong>{" "}
              {organizationProfile.registrationCurrent} (ancien numéro :{" "}
              {organizationProfile.registrationFormer}).
            </p>
            <p>
              <strong>Siège social :</strong>{" "}
              {organizationProfile.headquarters}.
            </p>
            <p>
              <strong>Email :</strong> {organizationProfile.email} —{" "}
              <strong>Téléphone :</strong> {organizationProfile.phoneDisplay}.
            </p>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
            <h2 className="font-display text-lg font-bold text-[var(--color-ink-charcoal)]">
              2. Responsable de publication et hébergement
            </h2>
            <p>
              Le nom du responsable de la gestion éditoriale et les coordonnées
              de l&apos;hébergeur de production seront renseignés lors du
              déploiement définitif sur le nom de domaine officiel d&apos;AFY.
            </p>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
            <h2 className="font-display text-lg font-bold text-[var(--color-ink-charcoal)]">
              3. Propriété intellectuelle et crédits médias
            </h2>
            <p>
              Les contenus institutionnels, textes et visuels officiels
              d&apos;AFY demeurent la propriété de l&apos;organisation ou de ses
              partenaires respectifs. Les photographies documentaires
              illustratives utilisées en attente des archives officielles
              respectent leurs licences Creative Commons attribuées (Wikimedia
              Commons).
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}

