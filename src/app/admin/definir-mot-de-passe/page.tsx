import type { Metadata } from "next";
import Link from "next/link";
import { findPublisherByInviteToken } from "@/lib/cms/users-store";
import { SetPasswordForm } from "@/components/admin/SetPasswordForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Définir mon mot de passe — Espace publications AFY",
  robots: { index: false, follow: false },
};

export default async function DefinePasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;
  const invitedUser = token ? await findPublisherByInviteToken(token) : null;

  return (
    <section className="container-institutional py-20">
      {!token || !invitedUser ? (
        <div className="mx-auto max-w-md rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] p-8 text-center shadow-[var(--shadow-subtle)]">
          <h1 className="font-display text-xl font-bold text-[var(--color-ink-charcoal)]">
            Lien d&apos;invitation invalide ou expiré
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
            Ce lien d&apos;activation n&apos;est plus valable ou a déjà été
            utilisé. Demandez au Super Administrateur d&apos;AFY de vous
            renvoyer une invitation par email.
          </p>
          <div className="mt-6">
            <Link
              href="/admin"
              className="inline-flex items-center rounded-[var(--radius-pill)] bg-[var(--color-brand-violet-deep)] px-5 py-2.5 font-display text-sm font-bold text-white"
            >
              Retour à la connexion
            </Link>
          </div>
        </div>
      ) : (
        <SetPasswordForm
          token={token}
          name={invitedUser.name}
          email={invitedUser.email}
        />
      )}
    </section>
  );
}
