"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, LogOut } from "lucide-react";

export function AdminLoginForm() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string };
      if (!res.ok || !data.ok) {
        setError(data.message || "Accès refusé.");
        setLoading(false);
        return;
      }
      router.refresh();
    } catch {
      setError("Erreur réseau lors de la connexion.");
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleLogin}
      className="mx-auto max-w-md rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] p-7 shadow-[var(--shadow-subtle)]"
    >
      <div className="flex items-center gap-2.5 text-[var(--color-brand-violet)]">
        <Lock className="h-5 w-5" aria-hidden="true" />
        <h1 className="font-display text-lg font-bold text-[var(--color-ink-charcoal)]">
          Accès espace d&apos;administration CMS
        </h1>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-[var(--color-ink-muted)]">
        Cet espace réservé permet de consulter les brouillons, les éléments à
        compléter avant publication et l&apos;état du connecteur CMS.
      </p>

      <div className="mt-5">
        <label
          htmlFor="admin-code"
          className="block text-xs font-semibold text-[var(--color-ink-charcoal)]"
        >
          Code d&apos;accès administrateur
        </label>
        <input
          id="admin-code"
          type="password"
          required
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Saisissez ADMIN_ACCESS_CODE"
          className="mt-1.5 w-full rounded-[var(--radius-control)] border border-[var(--color-border-strong)] bg-[var(--color-surface-warm)] px-3.5 py-2.5 text-sm"
        />
      </div>

      {error && (
        <p
          role="alert"
          className="mt-3 rounded-[var(--radius-control)] border border-[var(--color-status-error-border)] bg-[var(--color-status-error-bg)] px-3 py-2 text-xs text-[var(--color-status-error)]"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="mt-5 w-full rounded-[var(--radius-pill)] bg-[var(--color-brand-violet-deep)] px-5 py-2.5 font-display text-sm font-semibold text-white hover:bg-[var(--color-brand-violet)] disabled:opacity-60"
      >
        {loading ? "Vérification..." : "Se connecter"}
      </button>
    </form>
  );
}

export function AdminLogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleLogout() {
    setLoading(true);
    await fetch("/api/admin/logout", { method: "POST" });
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      disabled={loading}
      className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] border border-[var(--color-border-strong)] bg-[var(--color-surface-card)] px-4 py-2 text-xs font-semibold text-[var(--color-ink-charcoal)] hover:bg-[var(--color-surface-soft)]"
    >
      <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
      <span>Déconnexion</span>
    </button>
  );
}

