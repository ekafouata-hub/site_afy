"use client";

import React, { useEffect, useRef, useState } from "react";
import { UserPlus } from "lucide-react";
import { volunteerFormSchema } from "@/lib/validation/forms";
import { FormFeedback, inputBaseClass } from "@/components/forms/FormShared";

const AVAILABILITY_OPTIONS = [
  "Ponctuelle (événements / campagnes)",
  "Régulière (quelques heures par semaine)",
  "Temps plein / Mission dédiée",
  "À définir selon les besoins",
] as const;

export function VolunteerForm({ domainTitles }: { domainTitles: string[] }) {
  const startedAtRef = useRef<number>(0);

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);
  const [lastName, setLastName] = useState("");
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [skills, setSkills] = useState("");
  const [domainsOfInterest, setDomainsOfInterest] = useState<string[]>([]);
  const [availability, setAvailability] = useState<
    (typeof AVAILABILITY_OPTIONS)[number]
  >("À définir selon les besoins");
  const [motivation, setMotivation] = useState("");
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState<string | null>(null);

  function toggleDomain(title: string) {
    setDomainsOfInterest((prev) =>
      prev.includes(title) ? prev.filter((d) => d !== title) : [...prev, title]
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrors({});
    setFeedback(null);

    const payload = {
      lastName,
      firstName,
      email,
      phone,
      city,
      skills,
      domainsOfInterest,
      availability,
      motivation,
      consent,
      honeypot,
      startedAt: startedAtRef.current,
    };

    const parsed = volunteerFormSchema.safeParse(payload);
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || "form");
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      setStatus("error");
      setFeedback("Veuillez corriger les champs signalés.");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/volunteers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        errors?: Record<string, string>;
      };

      if (!res.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        setStatus("error");
        setFeedback(data.message || "Erreur lors de l'enregistrement.");
        return;
      }

      setStatus("success");
      setFeedback(
        data.message || "Votre proposition de bénévolat a bien été enregistrée."
      );
      setLastName("");
      setFirstName("");
      setEmail("");
      setPhone("");
      setCity("");
      setSkills("");
      setDomainsOfInterest([]);
      setMotivation("");
      setConsent(false);
      startedAtRef.current = Date.now();
    } catch {
      setStatus("error");
      setFeedback("Erreur réseau. Merci de réessayer ultérieurement.");
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="vol-website">Ne pas remplir</label>
        <input
          id="vol-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="vol-lastname"
            className="block text-xs font-semibold text-[var(--color-ink-charcoal)]"
          >
            Nom <span aria-hidden="true">*</span>
          </label>
          <input
            id="vol-lastname"
            type="text"
            required
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            className={inputBaseClass}
          />
          {errors.lastName && (
            <p className="mt-1 text-xs text-[var(--color-status-error)]">
              {errors.lastName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="vol-firstname"
            className="block text-xs font-semibold text-[var(--color-ink-charcoal)]"
          >
            Prénom <span aria-hidden="true">*</span>
          </label>
          <input
            id="vol-firstname"
            type="text"
            required
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className={inputBaseClass}
          />
          {errors.firstName && (
            <p className="mt-1 text-xs text-[var(--color-status-error)]">
              {errors.firstName}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label
            htmlFor="vol-email"
            className="block text-xs font-semibold text-[var(--color-ink-charcoal)]"
          >
            Email <span aria-hidden="true">*</span>
          </label>
          <input
            id="vol-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputBaseClass}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-[var(--color-status-error)]">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="vol-phone"
            className="block text-xs font-semibold text-[var(--color-ink-charcoal)]"
          >
            Téléphone <span aria-hidden="true">*</span>
          </label>
          <input
            id="vol-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={inputBaseClass}
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-[var(--color-status-error)]">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="vol-city"
            className="block text-xs font-semibold text-[var(--color-ink-charcoal)]"
          >
            Ville / Commune <span aria-hidden="true">*</span>
          </label>
          <input
            id="vol-city"
            type="text"
            required
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className={inputBaseClass}
            placeholder="Ex. Parakou"
          />
          {errors.city && (
            <p className="mt-1 text-xs text-[var(--color-status-error)]">
              {errors.city}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="vol-skills"
            className="block text-xs font-semibold text-[var(--color-ink-charcoal)]"
          >
            Compétences / Profil <span aria-hidden="true">*</span>
          </label>
          <input
            id="vol-skills"
            type="text"
            required
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            className={inputBaseClass}
            placeholder="Animation communautaire, droit, communication, suivi..."
          />
          {errors.skills && (
            <p className="mt-1 text-xs text-[var(--color-status-error)]">
              {errors.skills}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="vol-availability"
            className="block text-xs font-semibold text-[var(--color-ink-charcoal)]"
          >
            Disponibilités <span aria-hidden="true">*</span>
          </label>
          <select
            id="vol-availability"
            value={availability}
            onChange={(e) =>
              setAvailability(
                e.target.value as (typeof AVAILABILITY_OPTIONS)[number]
              )
            }
            className={inputBaseClass}
          >
            {AVAILABILITY_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <fieldset>
        <legend className="text-xs font-semibold text-[var(--color-ink-charcoal)]">
          Domaines d&apos;intérêt <span aria-hidden="true">*</span>
        </legend>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {domainTitles.map((title) => {
            const checked = domainsOfInterest.includes(title);
            return (
              <button
                key={title}
                type="button"
                aria-pressed={checked}
                onClick={() => toggleDomain(title)}
                className={`rounded-[var(--radius-pill)] border px-3 py-1.5 text-xs font-medium transition-colors ${
                  checked
                    ? "border-[var(--color-brand-violet)] bg-[var(--color-brand-violet-soft)] font-semibold text-[var(--color-brand-violet-deep)]"
                    : "border-[var(--color-border-neutral)] bg-[var(--color-surface-warm)] text-[var(--color-ink-secondary)] hover:bg-[var(--color-surface-soft)]"
                }`}
              >
                {title}
              </button>
            );
          })}
        </div>
        {errors.domainsOfInterest && (
          <p className="mt-1.5 text-xs text-[var(--color-status-error)]">
            {errors.domainsOfInterest}
          </p>
        )}
      </fieldset>

      <div>
        <label
          htmlFor="vol-motivation"
          className="block text-xs font-semibold text-[var(--color-ink-charcoal)]"
        >
          Motivation <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="vol-motivation"
          rows={4}
          required
          value={motivation}
          onChange={(e) => setMotivation(e.target.value)}
          className={inputBaseClass}
          placeholder="Expliquez pourquoi vous souhaitez vous engager auprès d'AFY..."
        />
        {errors.motivation && (
          <p className="mt-1 text-xs text-[var(--color-status-error)]">
            {errors.motivation}
          </p>
        )}
      </div>

      <div>
        <label className="flex items-start gap-3 text-xs leading-relaxed text-[var(--color-ink-secondary)]">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-[var(--color-border-strong)] accent-[var(--color-brand-violet)]"
          />
          <span>
            J&apos;accepte que mes coordonnées soient examinées par AFY dans le
            cadre d&apos;un engagement bénévole.
          </span>
        </label>
        {errors.consent && (
          <p className="mt-1 text-xs text-[var(--color-status-error)]">
            {errors.consent}
          </p>
        )}
      </div>

      <FormFeedback status={status} message={feedback} />

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex min-h-[46px] items-center gap-2 rounded-[var(--radius-pill)] bg-[var(--color-brand-orange)] px-6 py-3 font-display text-sm font-semibold text-white transition-colors hover:bg-[var(--color-brand-orange-hover)] disabled:opacity-60"
      >
        <UserPlus className="h-4 w-4" aria-hidden="true" />
        <span>
          {status === "submitting"
            ? "Enregistrement..."
            : "Proposer mon bénévolat"}
        </span>
      </button>
    </form>
  );
}
