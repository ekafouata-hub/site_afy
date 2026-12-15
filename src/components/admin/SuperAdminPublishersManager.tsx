"use client";

import React, { useState } from "react";
import {
  Check,
  Copy,
  Mail,
  RefreshCw,
  Shield,
  Trash2,
  UserCheck,
  UserPlus,
  UserX,
} from "lucide-react";
import type { PublicPublisher } from "@/lib/cms/users-store";

export function SuperAdminPublishersManager({
  initialPublishers,
}: {
  initialPublishers: PublicPublisher[];
}) {
  const [publishers, setPublishers] =
    useState<PublicPublisher[]>(initialPublishers);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [generatedLink, setGeneratedLink] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  async function handleInvitePublisher(e: React.FormEvent) {
    e.preventDefault();
    setFeedback(null);
    setGeneratedLink(null);
    setCopied(false);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/publishers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        publisher?: PublicPublisher;
        setupUrl?: string;
        emailSent?: boolean;
        emailNote?: string;
        message?: string;
      };
      if (!res.ok || !data.ok || !data.publisher) {
        setFeedback({
          type: "error",
          text: data.message || "Impossible d'ajouter ce membre.",
        });
        setLoading(false);
        return;
      }

      setPublishers((prev) => [data.publisher!, ...prev]);
      if (data.setupUrl) setGeneratedLink(data.setupUrl);
      setFeedback({
        type: "success",
        text: data.emailSent
          ? `Invitation envoyée par email à ${data.publisher.email} pour définir son mot de passe.`
          : `Membre ${data.publisher.email} ajouté. ${data.emailNote || ""}`,
      });
      setName("");
      setEmail("");
    } catch {
      setFeedback({
        type: "error",
        text: "Erreur réseau lors de l'ajout du membre.",
      });
    } finally {
      setLoading(false);
    }
  }

  async function handleResendInvite(pub: PublicPublisher) {
    setFeedback(null);
    setGeneratedLink(null);
    setCopied(false);
    const res = await fetch("/api/admin/publishers", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: pub.id, resendInvite: true }),
    });
    const data = (await res.json()) as {
      ok?: boolean;
      setupUrl?: string;
      emailSent?: boolean;
      emailNote?: string;
    };
    if (res.ok && data.ok) {
      if (data.setupUrl) setGeneratedLink(data.setupUrl);
      setFeedback({
        type: "success",
        text: data.emailSent
          ? `Nouvelle invitation envoyée à ${pub.email}.`
          : `Lien d'activation régénéré pour ${pub.email}. ${data.emailNote || ""}`,
      });
    }
  }

  async function handleToggleActive(pub: PublicPublisher) {
    const res = await fetch("/api/admin/publishers", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: pub.id, active: !pub.active }),
    });
    const data = (await res.json()) as {
      ok?: boolean;
      publisher?: PublicPublisher;
    };
    if (res.ok && data.ok && data.publisher) {
      setPublishers((prev) =>
        prev.map((p) => (p.id === pub.id ? data.publisher! : p))
      );
    }
  }

  async function handleDelete(pub: PublicPublisher) {
    const res = await fetch(
      `/api/admin/publishers?id=${encodeURIComponent(pub.id)}`,
      { method: "DELETE" }
    );
    if (res.ok) {
      setPublishers((prev) => prev.filter((p) => p.id !== pub.id));
    }
  }

  async function copyLink() {
    if (!generatedLink) return;
    try {
      await navigator.clipboard.writeText(generatedLink);
      setCopied(true);
    } catch {
      // ignore clipboard errors
    }
  }

  return (
    <div className="rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] p-6 shadow-[var(--shadow-subtle)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border-neutral)] pb-4">
        <div className="flex items-center gap-2.5">
          <Shield
            className="h-5 w-5 text-[var(--color-brand-violet)]"
            aria-hidden="true"
          />
          <div>
            <h2 className="font-display text-lg font-bold text-[var(--color-ink-charcoal)]">
              Gestion des membres « Chargé de publications »
            </h2>
            <p className="text-xs text-[var(--color-ink-muted)]">
              Ajoutez l&apos;adresse email d&apos;un membre : il recevra une
              invitation pour définir son propre mot de passe et publier dans
              Actualités (modifiable pendant 72 h).
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        {/* Formulaire d'invitation par email */}
        <form
          onSubmit={handleInvitePublisher}
          className="space-y-4 rounded-[var(--radius-control)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-warm)] p-5 lg:col-span-5"
        >
          <h3 className="flex items-center gap-2 font-display text-sm font-bold text-[var(--color-ink-charcoal)]">
            <UserPlus
              className="h-4 w-4 text-[var(--color-brand-orange-accessible)]"
              aria-hidden="true"
            />
            <span>Inviter un membre par email</span>
          </h3>

          <div>
            <label
              htmlFor="pub-user-name"
              className="block text-xs font-semibold text-[var(--color-ink-charcoal)]"
            >
              Nom complet du membre
            </label>
            <input
              id="pub-user-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex. Responsable Communication AFY"
              className="mt-1 w-full rounded-[var(--radius-control)] border border-[var(--color-border-strong)] bg-[var(--color-surface-card)] px-3 py-2 text-sm text-[var(--color-ink-charcoal)]"
            />
          </div>

          <div>
            <label
              htmlFor="pub-user-email"
              className="block text-xs font-semibold text-[var(--color-ink-charcoal)]"
            >
              Adresse email (recevra l&apos;invitation)
            </label>
            <input
              id="pub-user-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="membre@exemple.org"
              className="mt-1 w-full rounded-[var(--radius-control)] border border-[var(--color-border-strong)] bg-[var(--color-surface-card)] px-3 py-2 text-sm text-[var(--color-ink-charcoal)]"
            />
          </div>

          {feedback && (
            <p
              role={feedback.type === "success" ? "status" : "alert"}
              className={`rounded-[var(--radius-control)] border px-3 py-2 text-xs leading-relaxed ${
                feedback.type === "success"
                  ? "border-[var(--color-status-success-border)] bg-[var(--color-status-success-bg)] text-[var(--color-status-success)]"
                  : "border-[var(--color-status-error-border)] bg-[var(--color-status-error-bg)] text-[var(--color-status-error)]"
              }`}
            >
              {feedback.text}
            </p>
          )}

          {generatedLink && (
            <div className="space-y-2 rounded-[var(--radius-control)] border border-[var(--color-brand-violet)]/30 bg-[var(--color-brand-violet-soft)] p-3 text-xs">
              <p className="font-bold text-[var(--color-brand-violet)]">
                Lien direct de définition du mot de passe (valable 72 h) :
              </p>
              <p className="break-all rounded bg-[var(--color-surface-card)] p-2 font-mono text-[0.7rem] text-[var(--color-ink-charcoal)]">
                {generatedLink}
              </p>
              <button
                type="button"
                onClick={copyLink}
                className="inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] bg-[var(--color-brand-violet-deep)] px-3 py-1.5 text-xs font-bold text-white"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Lien copié</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copier le lien d&apos;activation</span>
                  </>
                )}
              </button>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="afy-action-btn inline-flex w-full items-center justify-center gap-2 rounded-[var(--radius-pill)] bg-[var(--color-brand-violet-deep)] px-5 py-2.5 font-display text-xs font-bold text-white hover:bg-[var(--color-brand-violet)] disabled:opacity-60"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {loading ? "Envoi de l'invitation..." : "Ajouter et inviter par email"}
            </span>
          </button>
        </form>

        {/* Liste des comptes habilités */}
        <div className="lg:col-span-7">
          <h3 className="font-display text-sm font-bold text-[var(--color-ink-charcoal)]">
            Membres habilités aux publications ({publishers.length})
          </h3>
          {publishers.length === 0 ? (
            <div className="mt-3 rounded-[var(--radius-control)] border border-dashed border-[var(--color-border-neutral)] bg-[var(--color-surface-warm)] p-6 text-center text-sm text-[var(--color-ink-muted)]">
              Aucun membre chargé des publications invité pour le moment.
            </div>
          ) : (
            <div className="mt-3 divide-y divide-[var(--color-border-neutral)] rounded-[var(--radius-control)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-warm)]">
              {publishers.map((pub) => (
                <div
                  key={pub.id}
                  className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-display text-sm font-bold text-[var(--color-ink-charcoal)]">
                        {pub.name}
                      </p>
                      <span
                        className={`rounded-[var(--radius-pill)] px-2.5 py-0.5 text-[0.7rem] font-bold ${
                          !pub.passwordSetupDone
                            ? "bg-[var(--color-status-warning-bg)] text-[var(--color-status-warning)]"
                            : pub.active
                              ? "bg-[var(--color-status-success-bg)] text-[var(--color-status-success)]"
                              : "bg-[var(--color-status-error-bg)] text-[var(--color-status-error)]"
                        }`}
                      >
                        {!pub.passwordSetupDone
                          ? "En attente du mot de passe"
                          : pub.active
                            ? "Actif"
                            : "Suspendu"}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[var(--color-ink-muted)]">
                      {pub.email} — Publications (verrouillage après 72 h)
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {!pub.passwordSetupDone && (
                      <button
                        type="button"
                        onClick={() => handleResendInvite(pub)}
                        className="inline-flex items-center gap-1 rounded-[var(--radius-pill)] border border-[var(--color-brand-violet)] bg-[var(--color-surface-card)] px-3 py-1.5 text-xs font-semibold text-[var(--color-brand-violet)]"
                      >
                        <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Renvoyer le lien</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => handleToggleActive(pub)}
                      className="inline-flex items-center gap-1 rounded-[var(--radius-pill)] border border-[var(--color-border-strong)] bg-[var(--color-surface-card)] px-3 py-1.5 text-xs font-semibold text-[var(--color-ink-charcoal)] hover:border-[var(--color-brand-violet)]"
                    >
                      {pub.active ? (
                        <>
                          <UserX className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Suspendre</span>
                        </>
                      ) : (
                        <>
                          <UserCheck
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          <span>Réactiver</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(pub)}
                      aria-label={`Supprimer ${pub.email}`}
                      className="inline-flex items-center gap-1 rounded-[var(--radius-pill)] px-2.5 py-1.5 text-xs font-semibold text-[var(--color-status-error)] hover:bg-[var(--color-status-error-bg)]"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Supprimer</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
