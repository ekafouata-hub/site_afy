"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { KeyRound, Lock, LogOut, Mail } from "lucide-react";

export function AdminLoginForm() {
  const router = useRouter();
  const [loginMode, setLoginMode] = useState<"credentials" | "code">(
    "credentials"
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const payload =
        loginMode === "credentials" ? { email, password } : { code };
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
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
    <div className="mx-auto max-w-md rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] p-7 shadow-[var(--shadow-subtle)]">
      <div className="flex items-center gap-2.5 text-[var(--color-brand-violet)]">
        <Lock className="h-5 w-5" aria-hidden="true" />
        <h1 className="font-display text-xl font-bold text-[var(--color-ink-charcoal)]">
          Connexion espace éditorial AFY
        </h1>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
        Connectez-vous avec votre email et mot de passe (Chargé de publications)
        ou avec le code Super Administrateur.
      </p>

      {/* Sélecteur de mode de connexion */}
      <div
        role="tablist"
        aria-label="Mode de connexion"
        className="mt-5 grid grid-cols-2 gap-1.5 rounded-[var(--radius-pill)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-warm)] p-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={loginMode === "credentials"}
          onClick={() => {
            setLoginMode("credentials");
            setError(null);
          }}
          className={`inline-flex items-center justify-center gap-1.5 rounded-[var(--radius-pill)] px-3 py-2 text-xs font-bold transition-colors ${
            loginMode === "credentials"
              ? "bg-[var(--color-brand-violet-deep)] text-white"
              : "text-[var(--color-ink-secondary)]"
          }`}
        >
          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Email &amp; Mot de passe</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={loginMode === "code"}
          onClick={() => {
            setLoginMode("code");
            setError(null);
          }}
          className={`inline-flex items-center justify-center gap-1.5 rounded-[var(--radius-pill)] px-3 py-2 text-xs font-bold transition-colors ${
            loginMode === "code"
              ? "bg-[var(--color-brand-violet-deep)] text-white"
              : "text-[var(--color-ink-secondary)]"
          }`}
        >
          <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Code Super Admin</span>
        </button>
      </div>

      <form onSubmit={handleLogin} className="mt-5 space-y-4">
        {loginMode === "credentials" ? (
          <>
            <div>
              <label
                htmlFor="login-email"
                className="block text-xs font-semibold text-[var(--color-ink-charcoal)]"
              >
                Adresse email
              </label>
              <input
                id="login-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="redacteur@afy-ong.org"
                className="mt-1.5 w-full rounded-[var(--radius-control)] border border-[var(--color-border-strong)] bg-[var(--color-surface-warm)] px-3.5 py-2.5 text-sm text-[var(--color-ink-charcoal)]"
              />
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-xs font-semibold text-[var(--color-ink-charcoal)]"
              >
                Mot de passe
              </label>
              <input
                id="login-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Votre mot de passe"
                className="mt-1.5 w-full rounded-[var(--radius-control)] border border-[var(--color-border-strong)] bg-[var(--color-surface-warm)] px-3.5 py-2.5 text-sm text-[var(--color-ink-charcoal)]"
              />
            </div>
          </>
        ) : (
          <div>
            <label
              htmlFor="admin-code"
              className="block text-xs font-semibold text-[var(--color-ink-charcoal)]"
            >
              Code d&apos;accès Super Administrateur
            </label>
            <input
              id="admin-code"
              type="password"
              required
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Saisissez ADMIN_ACCESS_CODE"
              className="mt-1.5 w-full rounded-[var(--radius-control)] border border-[var(--color-border-strong)] bg-[var(--color-surface-warm)] px-3.5 py-2.5 text-sm text-[var(--color-ink-charcoal)]"
            />
          </div>
        )}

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
          className="afy-action-btn w-full rounded-[var(--radius-pill)] bg-[var(--color-brand-orange)] px-5 py-3 font-display text-sm font-bold text-white hover:bg-[var(--color-brand-orange-hover)] disabled:opacity-60"
        >
          {loading ? "Connexion en cours..." : "Se connecter"}
        </button>
      </form>
    </div>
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
      className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] border border-[var(--color-border-strong)] bg-[var(--color-surface-card)] px-4 py-2 text-xs font-bold text-[var(--color-ink-charcoal)] hover:bg-[var(--color-surface-soft)]"
    >
      <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
      <span>Déconnexion</span>
    </button>
  );
}
