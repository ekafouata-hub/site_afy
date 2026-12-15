"use client";

import React, { useState } from "react";
import { Shield, Trash2, UserCheck, UserPlus, UserX } from "lucide-react";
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
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  async function handleCreatePublisher(e: React.FormEvent) {
    e.preventDefault();
    setFeedback(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/publishers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        publisher?: PublicPublisher;
        message?: string;
      };
      if (!res.ok || !data.ok || !data.publisher) {
        setFeedback({
          type: "error",
          text: data.message || "Impossible d'ajouter ce compte.",
        });
        setLoading(false);
        return;
      }

      setPublishers((prev) => [data.publisher!, ...prev]);
      setFeedback({
        type: "success",
        text: `Compte créé pour ${data.publisher.email}. Communiquez-lui son email et le mot de passe défini pour qu'il se connecte sur /admin.`,
      });
      setName("");
      setEmail("");
      setPassword("");
    } catch {
      setFeedback({
        type: "error",
        text: "Erreur réseau lors de la création du compte.",
      });
    } finally {
      setLoading(false);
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
              Gestion des accès « Chargé de publications »
            </h2>
            <p className="text-xs text-[var(--color-ink-muted)]">
              Réservé au Super Administrateur : ajoutez l&apos;email et le mot
              de passe d&apos;une personne habilitée uniquement à publier dans
              Actualités.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        {/* Formulaire d'ajout d'un rédacteur */}
        <form
          onSubmit={handleCreatePublisher}
          className="space-y-4 rounded-[var(--radius-control)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-warm)] p-5 lg:col-span-5"
        >
          <h3 className="flex items-center gap-2 font-display text-sm font-bold text-[var(--color-ink-charcoal)]">
            <UserPlus
              className="h-4 w-4 text-[var(--color-brand-orange-accessible)]"
              aria-hidden="true"
            />
            <span>Autoriser un nouveau chargé de publications</span>
          </h3>

          <div>
            <label
              htmlFor="pub-user-name"
              className="block text-xs font-semibold text-[var(--color-ink-charcoal)]"
            >
              Nom complet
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
              Adresse email de connexion
            </label>
            <input
              id="pub-user-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="publication@afy-ong.org"
              className="mt-1 w-full rounded-[var(--radius-control)] border border-[var(--color-border-strong)] bg-[var(--color-surface-card)] px-3 py-2 text-sm text-[var(--color-ink-charcoal)]"
            />
          </div>

          <div>
            <label
              htmlFor="pub-user-password"
              className="block text-xs font-semibold text-[var(--color-ink-charcoal)]"
            >
              Mot de passe à lui fournir (8 caractères min.)
            </label>
            <input
              id="pub-user-password"
              type="text"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mot de passe sécurisé"
              className="mt-1 w-full rounded-[var(--radius-control)] border border-[var(--color-border-strong)] bg-[var(--color-surface-card)] px-3 py-2 text-sm text-[var(--color-ink-charcoal)]"
            />
          </div>

          {feedback && (
            <p
              role={feedback.type === "success" ? "status" : "alert"}
              className={`rounded-[var(--radius-control)] border px-3 py-2 text-xs ${
                feedback.type === "success"
                  ? "border-[var(--color-status-success-border)] bg-[var(--color-status-success-bg)] text-[var(--color-status-success)]"
                  : "border-[var(--color-status-error-border)] bg-[var(--color-status-error-bg)] text-[var(--color-status-error)]"
              }`}
            >
              {feedback.text}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="afy-action-btn w-full rounded-[var(--radius-pill)] bg-[var(--color-brand-violet-deep)] px-5 py-2.5 font-display text-xs font-bold text-white hover:bg-[var(--color-brand-violet)] disabled:opacity-60"
          >
            {loading ? "Création..." : "Ajouter cet accès"}
          </button>
        </form>

        {/* Liste des comptes habilités */}
        <div className="lg:col-span-7">
          <h3 className="font-display text-sm font-bold text-[var(--color-ink-charcoal)]">
            Comptes habilités aux publications ({publishers.length})
          </h3>
          {publishers.length === 0 ? (
            <div className="mt-3 rounded-[var(--radius-control)] border border-dashed border-[var(--color-border-neutral)] bg-[var(--color-surface-warm)] p-6 text-center text-sm text-[var(--color-ink-muted)]">
              Aucun chargé de publications enregistré pour le moment.
            </div>
          ) : (
            <div className="mt-3 divide-y divide-[var(--color-border-neutral)] rounded-[var(--radius-control)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-warm)]">
              {publishers.map((pub) => (
                <div
                  key={pub.id}
                  className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-display text-sm font-bold text-[var(--color-ink-charcoal)]">
                        {pub.name}
                      </p>
                      <span
                        className={`rounded-[var(--radius-pill)] px-2.5 py-0.5 text-[0.7rem] font-bold ${
                          pub.active
                            ? "bg-[var(--color-status-success-bg)] text-[var(--color-status-success)]"
                            : "bg-[var(--color-status-error-bg)] text-[var(--color-status-error)]"
                        }`}
                      >
                        {pub.active ? "Actif" : "Suspendu"}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[var(--color-ink-muted)]">
                      {pub.email} — Rôle : Publications uniquement
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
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
