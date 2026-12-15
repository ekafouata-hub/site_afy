"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Eye,
  EyeOff,
  ImagePlus,
  Lock,
  Newspaper,
  Pencil,
  Send,
  Trash2,
  X,
} from "lucide-react";
import type { AdminRole } from "@/lib/auth/admin-session";
import type { NewsArticle, NewsCategory, PublishStatus } from "@/types/cms";

const NEWS_CATEGORIES: NewsCategory[] = [
  "Actualité institutionnelle",
  "Activité de terrain",
  "Campagne",
  "Événement",
  "Publication",
  "Annonce",
];

const EDIT_WINDOW_MS = 72 * 60 * 60 * 1000;

function getEditWindowInfo(article: NewsArticle): {
  within72h: boolean;
  label: string;
} {
  const ref = article.createdAt || article.publishedAt;
  if (!ref) return { within72h: false, label: "Verrouillé (> 72 h)" };
  const elapsed = Date.now() - new Date(ref).getTime();
  if (elapsed > EDIT_WINDOW_MS) {
    return {
      within72h: false,
      label: "Verrouillé (> 72 h) — Super Admin uniquement",
    };
  }
  const remainingHours = Math.max(
    1,
    Math.ceil((EDIT_WINDOW_MS - elapsed) / (60 * 60 * 1000))
  );
  return {
    within72h: true,
    label: `Modifiable encore ${remainingHours} h`,
  };
}

export function PublisherWorkspace({
  initialPublications,
  role,
}: {
  initialPublications: NewsArticle[];
  role: AdminRole;
}) {
  const router = useRouter();
  const [publications, setPublications] =
    useState<NewsArticle[]>(initialPublications);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<NewsCategory>(
    "Activité de terrain"
  );
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [coverImagePath, setCoverImagePath] = useState("");
  const [coverImageAlt, setCoverImageAlt] = useState("");

  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const resetForm = () => {
    setEditingId(null);
    setTitle("");
    setCategory("Activité de terrain");
    setExcerpt("");
    setContent("");
    setCoverImagePath("");
    setCoverImageAlt("");
  };

  const startEditing = (article: NewsArticle) => {
    setFeedback(null);
    setEditingId(article.id);
    setTitle(article.title);
    setCategory(article.category);
    setExcerpt(article.excerpt);
    setContent(article.paragraphs.join("\n\n"));
    setCoverImagePath(article.coverImagePath || "");
    setCoverImageAlt(article.coverImageAlt || "");
  };

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setFeedback(null);
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = (await res.json()) as {
        ok?: boolean;
        url?: string;
        message?: string;
      };

      if (!res.ok || !data.ok || !data.url) {
        setFeedback({
          type: "error",
          text: data.message || "Échec de l'envoi de la photo.",
        });
        setUploading(false);
        return;
      }

      setCoverImagePath(data.url);
      setUploading(false);
    } catch {
      setFeedback({
        type: "error",
        text: "Erreur réseau lors du téléversement de la photo.",
      });
      setUploading(false);
    }
  }

  async function submitPublication(targetStatus: PublishStatus) {
    setFeedback(null);
    setSubmitting(true);

    const isEditing = Boolean(editingId);

    try {
      const res = await fetch("/api/admin/publications", {
        method: isEditing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...(isEditing ? { id: editingId } : {}),
          title,
          category,
          excerpt,
          content,
          coverImagePath,
          coverImageAlt,
          status: targetStatus,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        publication?: NewsArticle;
        message?: string;
      };

      if (!res.ok || !data.ok || !data.publication) {
        setFeedback({
          type: "error",
          text: data.message || "Impossible d'enregistrer la publication.",
        });
        setSubmitting(false);
        return;
      }

      if (isEditing) {
        setPublications((prev) =>
          prev.map((p) => (p.id === editingId ? data.publication! : p))
        );
        setFeedback({
          type: "success",
          text: `Publication « ${data.publication.title} » mise à jour.`,
        });
      } else {
        setPublications((prev) => [data.publication!, ...prev]);
        setFeedback({
          type: "success",
          text:
            targetStatus === "published"
              ? `Publication « ${data.publication.title} » mise en ligne sur l'accueil et dans Actualités.`
              : `Brouillon « ${data.publication.title} » enregistré.`,
        });
      }

      resetForm();
      router.refresh();
    } catch {
      setFeedback({
        type: "error",
        text: "Erreur réseau lors de la publication.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleToggleStatus(article: NewsArticle) {
    setFeedback(null);
    const nextStatus: PublishStatus =
      article.status === "published" ? "draft" : "published";
    const res = await fetch("/api/admin/publications", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: article.id, status: nextStatus }),
    });
    const data = (await res.json()) as {
      ok?: boolean;
      publication?: NewsArticle;
      message?: string;
    };
    if (!res.ok || !data.ok || !data.publication) {
      setFeedback({
        type: "error",
        text: data.message || "Action impossible.",
      });
      return;
    }
    setPublications((prev) =>
      prev.map((p) => (p.id === article.id ? data.publication! : p))
    );
    router.refresh();
  }

  async function handleDelete(article: NewsArticle) {
    setFeedback(null);
    const res = await fetch(
      `/api/admin/publications?id=${encodeURIComponent(article.id)}`,
      { method: "DELETE" }
    );
    const data = (await res.json()) as { ok?: boolean; message?: string };
    if (!res.ok || !data.ok) {
      setFeedback({
        type: "error",
        text: data.message || "Suppression impossible.",
      });
      return;
    }
    if (editingId === article.id) resetForm();
    setPublications((prev) => prev.filter((p) => p.id !== article.id));
    router.refresh();
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Formulaire de publication / modification */}
      <div className="rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] p-6 shadow-[var(--shadow-subtle)] lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border-neutral)] pb-4">
          <div className="flex items-center gap-2.5">
            <Newspaper
              className="h-5 w-5 text-[var(--color-brand-orange-accessible)]"
              aria-hidden="true"
            />
            <h2 className="font-display text-lg font-bold text-[var(--color-ink-charcoal)]">
              {editingId
                ? "Modifier la publication"
                : "Nouvelle publication (Actualités & Accueil)"}
            </h2>
          </div>

          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-1 rounded-[var(--radius-pill)] border border-[var(--color-border-strong)] px-3 py-1 text-xs font-semibold text-[var(--color-ink-charcoal)]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Annuler la modification</span>
            </button>
          )}
        </div>

        <div className="mt-5 space-y-5">
          <div>
            <label
              htmlFor="pub-title"
              className="block text-xs font-semibold text-[var(--color-ink-charcoal)]"
            >
              Titre de la publication <span aria-hidden="true">*</span>
            </label>
            <input
              id="pub-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex. Atelier communautaire de sensibilisation à Parakou"
              className="mt-1.5 w-full rounded-[var(--radius-control)] border border-[var(--color-border-strong)] bg-[var(--color-surface-warm)] px-3.5 py-2.5 text-sm text-[var(--color-ink-charcoal)]"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="pub-category"
                className="block text-xs font-semibold text-[var(--color-ink-charcoal)]"
              >
                Catégorie <span aria-hidden="true">*</span>
              </label>
              <select
                id="pub-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as NewsCategory)}
                className="mt-1.5 w-full rounded-[var(--radius-control)] border border-[var(--color-border-strong)] bg-[var(--color-surface-warm)] px-3.5 py-2.5 text-sm text-[var(--color-ink-charcoal)]"
              >
                {NEWS_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="pub-photo"
                className="block text-xs font-semibold text-[var(--color-ink-charcoal)]"
              >
                Photo de couverture (JPG, PNG, WebP — max 5 Mo)
              </label>
              <label
                htmlFor="pub-photo"
                className="mt-1.5 flex cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-control)] border border-dashed border-[var(--color-brand-violet)] bg-[var(--color-brand-violet-soft)]/50 px-3.5 py-2.5 text-xs font-bold text-[var(--color-brand-violet)] hover:bg-[var(--color-brand-violet-soft)]"
              >
                <ImagePlus className="h-4 w-4" aria-hidden="true" />
                <span>
                  {uploading
                    ? "Téléversement..."
                    : coverImagePath
                      ? "Remplacer la photo"
                      : "Choisir une photo"}
                </span>
                <input
                  id="pub-photo"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>
            </div>
          </div>

          {coverImagePath && (
            <div className="rounded-[var(--radius-control)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-warm)] p-3">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={coverImagePath}
                  alt={coverImageAlt || "Aperçu de couverture"}
                  className="h-24 w-36 rounded object-cover"
                />
                <div className="flex-1 space-y-2">
                  <input
                    type="text"
                    value={coverImageAlt}
                    onChange={(e) => setCoverImageAlt(e.target.value)}
                    placeholder="Légende / description de la photo (optionnel)"
                    className="w-full rounded-[var(--radius-control)] border border-[var(--color-border-strong)] bg-[var(--color-surface-card)] px-3 py-1.5 text-xs text-[var(--color-ink-charcoal)]"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setCoverImagePath("");
                      setCoverImageAlt("");
                    }}
                    className="text-xs font-semibold text-[var(--color-status-error)] hover:underline"
                  >
                    Retirer la photo
                  </button>
                </div>
              </div>
            </div>
          )}

          <div>
            <label
              htmlFor="pub-excerpt"
              className="block text-xs font-semibold text-[var(--color-ink-charcoal)]"
            >
              Résumé court / Chapô (optionnel — généré automatiquement si vide)
            </label>
            <input
              id="pub-excerpt"
              type="text"
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              placeholder="Phrase d'accroche affichée sur l'accueil et la liste des actualités"
              className="mt-1.5 w-full rounded-[var(--radius-control)] border border-[var(--color-border-strong)] bg-[var(--color-surface-warm)] px-3.5 py-2.5 text-sm text-[var(--color-ink-charcoal)]"
            />
          </div>

          <div>
            <label
              htmlFor="pub-content"
              className="block text-xs font-semibold text-[var(--color-ink-charcoal)]"
            >
              Contenu de la publication <span aria-hidden="true">*</span>
            </label>
            <textarea
              id="pub-content"
              rows={7}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Rédigez le contenu complet de l'actualité (séparez les paragraphes par une ligne vide)..."
              className="mt-1.5 w-full rounded-[var(--radius-control)] border border-[var(--color-border-strong)] bg-[var(--color-surface-warm)] px-3.5 py-2.5 text-sm leading-relaxed text-[var(--color-ink-charcoal)]"
            />
          </div>

          {feedback && (
            <div
              role={feedback.type === "success" ? "status" : "alert"}
              className={`flex items-start gap-2 rounded-[var(--radius-control)] border px-4 py-3 text-xs font-medium ${
                feedback.type === "success"
                  ? "border-[var(--color-status-success-border)] bg-[var(--color-status-success-bg)] text-[var(--color-status-success)]"
                  : "border-[var(--color-status-error-border)] bg-[var(--color-status-error-bg)] text-[var(--color-status-error)]"
              }`}
            >
              {feedback.type === "success" && (
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
              )}
              <span>{feedback.text}</span>
            </div>
          )}

          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              disabled={submitting || uploading}
              onClick={() => submitPublication("published")}
              className="afy-action-btn inline-flex items-center gap-2 rounded-[var(--radius-pill)] bg-[var(--color-brand-orange)] px-6 py-2.5 font-display text-sm font-bold text-white hover:bg-[var(--color-brand-orange-hover)] disabled:opacity-60"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>
                {submitting
                  ? "Enregistrement..."
                  : editingId
                    ? "Enregistrer et publier"
                    : "Publier maintenant"}
              </span>
            </button>

            <button
              type="button"
              disabled={submitting || uploading}
              onClick={() => submitPublication("draft")}
              className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] border border-[var(--color-border-strong)] bg-[var(--color-surface-warm)] px-5 py-2.5 font-display text-sm font-semibold text-[var(--color-ink-charcoal)] hover:bg-[var(--color-surface-soft)] disabled:opacity-60"
            >
              <span>Enregistrer en brouillon</span>
            </button>
          </div>
        </div>
      </div>

      {/* Liste des publications existantes */}
      <div className="rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] p-6 shadow-[var(--shadow-subtle)] lg:col-span-5">
        <h2 className="font-display text-lg font-bold text-[var(--color-ink-charcoal)]">
          Publications enregistrées ({publications.length})
        </h2>
        <p className="mt-1 text-xs text-[var(--color-ink-muted)]">
          {role === "super_admin"
            ? "En tant que Super Administrateur, vous pouvez modifier ou supprimer toute publication sans limite de temps."
            : "Vous pouvez modifier vos publications pendant 72 heures. Passé ce délai, seul le Super Administrateur peut les modifier ou les supprimer."}
        </p>

        {publications.length === 0 ? (
          <div className="mt-6 rounded-[var(--radius-control)] border border-dashed border-[var(--color-border-neutral)] bg-[var(--color-surface-warm)] p-6 text-center text-sm text-[var(--color-ink-muted)]">
            Aucune publication pour le moment. Utilisez le formulaire à gauche
            pour publier votre première actualité.
          </div>
        ) : (
          <div className="mt-5 space-y-4">
            {publications.map((article) => {
              const windowInfo = getEditWindowInfo(article);
              const canEditOrDelete =
                role === "super_admin" || windowInfo.within72h;

              return (
                <article
                  key={article.id}
                  className="rounded-[var(--radius-control)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-warm)] p-4"
                >
                  <div className="flex gap-3.5">
                    {article.coverImagePath && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={article.coverImagePath}
                        alt={article.coverImageAlt || article.title}
                        className="h-16 w-20 shrink-0 rounded object-cover"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[0.7rem] font-bold uppercase tracking-wider text-[var(--color-brand-orange-accessible)]">
                          {article.category}
                        </span>
                        <span
                          className={`rounded-[var(--radius-pill)] px-2.5 py-0.5 text-[0.7rem] font-bold ${
                            article.status === "published"
                              ? "bg-[var(--color-status-success-bg)] text-[var(--color-status-success)]"
                              : "bg-[var(--color-status-warning-bg)] text-[var(--color-status-warning)]"
                          }`}
                        >
                          {article.status === "published"
                            ? "Publié"
                            : "Brouillon"}
                        </span>
                      </div>

                      <h3 className="mt-1 font-display text-sm font-bold leading-snug text-[var(--color-ink-charcoal)]">
                        {article.title}
                      </h3>
                      <p className="mt-1 text-xs text-[var(--color-ink-muted)]">
                        {article.publishedAt} · {article.author}
                      </p>

                      {role !== "super_admin" && (
                        <p className="mt-1.5 inline-flex items-center gap-1 text-[0.7rem] font-semibold text-[var(--color-ink-muted)]">
                          {windowInfo.within72h ? (
                            <Clock
                              className="h-3 w-3 text-[var(--color-brand-orange-accessible)]"
                              aria-hidden="true"
                            />
                          ) : (
                            <Lock
                              className="h-3 w-3 text-[var(--color-status-error)]"
                              aria-hidden="true"
                            />
                          )}
                          <span>{windowInfo.label}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-border-neutral)] pt-3">
                    <div className="flex flex-wrap gap-2">
                      {canEditOrDelete && (
                        <>
                          <button
                            type="button"
                            onClick={() => startEditing(article)}
                            className="inline-flex items-center gap-1 rounded-[var(--radius-pill)] border border-[var(--color-brand-violet)] bg-[var(--color-surface-card)] px-3 py-1 text-xs font-semibold text-[var(--color-brand-violet)]"
                          >
                            <Pencil className="h-3 w-3" aria-hidden="true" />
                            <span>Modifier</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleToggleStatus(article)}
                            className="inline-flex items-center gap-1 rounded-[var(--radius-pill)] border border-[var(--color-border-strong)] bg-[var(--color-surface-card)] px-3 py-1 text-xs font-semibold text-[var(--color-ink-charcoal)]"
                          >
                            {article.status === "published" ? (
                              <>
                                <EyeOff
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                                <span>Brouillon</span>
                              </>
                            ) : (
                              <>
                                <Eye
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                                <span>Publier</span>
                              </>
                            )}
                          </button>
                        </>
                      )}

                      {article.status === "published" && (
                        <Link
                          href={`/actualites/${article.slug}`}
                          target="_blank"
                          className="inline-flex items-center gap-1 rounded-[var(--radius-pill)] bg-[var(--color-brand-violet-soft)] px-3 py-1 text-xs font-semibold text-[var(--color-brand-violet)]"
                        >
                          <span>Voir</span>
                          <ExternalLink
                            className="h-3 w-3"
                            aria-hidden="true"
                          />
                        </Link>
                      )}
                    </div>

                    {canEditOrDelete && (
                      <button
                        type="button"
                        onClick={() => handleDelete(article)}
                        aria-label={`Supprimer ${article.title}`}
                        className="inline-flex items-center gap-1 rounded-[var(--radius-pill)] px-2.5 py-1 text-xs font-semibold text-[var(--color-status-error)] hover:bg-[var(--color-status-error-bg)]"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Supprimer</span>
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
