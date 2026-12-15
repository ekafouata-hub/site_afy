"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, KeyRound } from "lucide-react";

export function SetPasswordForm({
  token,
  name,
  email,
}: {
  token: string;
  name: string;
  email: string;
}) {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/set-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password, confirmPassword }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string };
      if (!res.ok || !data.ok) {
        setError(data.message || "Impossible de définir le mot de passe.");
        setLoading(false);
        return;
      }
      setDone(true);
    } catch {
      setError("Erreur réseau. Merci de réessayer.");
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return (
      <div className="mx-auto max-w-md rounded-[var(--radius-card)] border border-[var(--color-status-success-border)] bg-[var(--color-surface-card)] p-8 text-center shadow-[var(--shadow-subtle)]">
        <CheckCircle2
          className="mx-auto h-10 w-10 text-[var(--color-status-success)]"
          aria-hidden="true"
        />
        <h1 className="mt-4 font-display text-xl font-bold text-[var(--color-ink-charcoal)]">
          Mot de passe enregistré
        </h1>
        <p className="mt-2 text-sm text-[var(--color-ink-muted)]">
          Votre compte <strong>{email}</strong> est maintenant activé. Vous
          pouvez vous connecter pour publier et gérer les actualités (dans la
          fenêtre de 72 heures suivant chaque publication).
        </p>
        <div className="mt-6">
          <Link
            href="/admin"
            className="afy-action-btn inline-flex items-center justify-center rounded-[var(--radius-pill)] bg-[var(--color-brand-orange)] px-6 py-3 font-display text-sm font-bold text-white"
          >
            Aller à la page de connexion
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-md space-y-5 rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] p-7 shadow-[var(--shadow-subtle)]"
    >
      <div className="flex items-center gap-2.5 text-[var(--color-brand-violet)]">
        <KeyRound className="h-5 w-5" aria-hidden="true" />
        <h1 className="font-display text-xl font-bold text-[var(--color-ink-charcoal)]">
          Définir votre mot de passe
        </h1>
      </div>
      <p className="text-sm leading-relaxed text-[var(--color-ink-muted)]">
        Bienvenue <strong>{name}</strong> ({email}). Choisissez votre mot de
        passe de connexion à l&apos;espace de publication AFY.
      </p>

      <div>
        <label
          htmlFor="setup-password"
          className="block text-xs font-semibold text-[var(--color-ink-charcoal)]"
        >
          Nouveau mot de passe (8 caractères minimum)
        </label>
        <input
          id="setup-password"
          type="password"
          required
          minLength={8}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mt-1.5 w-full rounded-[var(--radius-control)] border border-[var(--color-border-strong)] bg-[var(--color-surface-warm)] px-3.5 py-2.5 text-sm text-[var(--color-ink-charcoal)]"
        />
      </div>

      <div>
        <label
          htmlFor="setup-confirm"
          className="block text-xs font-semibold text-[var(--color-ink-charcoal)]"
        >
          Confirmer le mot de passe
        </label>
        <input
          id="setup-confirm"
          type="password"
          required
          minLength={8}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="mt-1.5 w-full rounded-[var(--radius-control)] border border-[var(--color-border-strong)] bg-[var(--color-surface-warm)] px-3.5 py-2.5 text-sm text-[var(--color-ink-charcoal)]"
        />
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-[var(--radius-control)] border border-[var(--color-status-error-border)] bg-[var(--color-status-error-bg)] px-3 py-2 text-xs text-[var(--color-status-error)]"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="afy-action-btn w-full rounded-[var(--radius-pill)] bg-[var(--color-brand-orange)] px-5 py-3 font-display text-sm font-bold text-white disabled:opacity-60"
      >
        {loading ? "Activation..." : "Valider et activer mon compte"}
      </button>
    </form>
  );
}
