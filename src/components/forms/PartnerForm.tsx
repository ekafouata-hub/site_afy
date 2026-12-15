"use client";

import React, { useEffect, useRef, useState } from "react";
import { Handshake } from "lucide-react";
import { partnerFormSchema } from "@/lib/validation/forms";
import { FormFeedback, inputBaseClass } from "@/components/forms/FormShared";

const PARTNERSHIP_TYPES = [
  "Partenariat technique et opérationnel",
  "Soutien financier / Bailleur de fonds",
  "Plaidoyer et coalition",
  "Coopération institutionnelle",
  "Autre collaboration",
] as const;

export function PartnerForm() {
  const startedAtRef = useRef<number>(0);

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);
  const [organizationName, setOrganizationName] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [partnershipType, setPartnershipType] = useState<
    (typeof PARTNERSHIP_TYPES)[number]
  >("Partenariat technique et opérationnel");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrors({});
    setFeedback(null);

    const payload = {
      organizationName,
      contactName,
      email,
      phone,
      partnershipType,
      message,
      consent,
      honeypot,
      startedAt: startedAtRef.current,
    };

    const parsed = partnerFormSchema.safeParse(payload);
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || "form");
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      setStatus("error");
      setFeedback("Veuillez vérifier les champs requis ci-dessous.");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/partners", {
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
        setFeedback(
          data.message || "Impossible d'enregistrer votre proposition pour le moment."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data.message || "Votre proposition de partenariat a bien été enregistrée."
      );
      setOrganizationName("");
      setContactName("");
      setEmail("");
      setPhone("");
      setMessage("");
      setConsent(false);
      startedAtRef.current = Date.now();
    } catch {
      setStatus("error");
      setFeedback(
        "Erreur de connexion. Vous pouvez contacter AFY directement à actionforyouthrights@gmail.com."
      );
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="partner-website">Ne pas remplir</label>
        <input
          id="partner-website"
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
            htmlFor="partner-org"
            className="block text-xs font-semibold text-[var(--color-ink-charcoal)]"
          >
            Nom de l&apos;organisation <span aria-hidden="true">*</span>
          </label>
          <input
            id="partner-org"
            type="text"
            required
            value={organizationName}
            onChange={(e) => setOrganizationName(e.target.value)}
            aria-invalid={Boolean(errors.organizationName)}
            className={inputBaseClass}
            placeholder="Institution, ONG, bailleur, entreprise..."
          />
          {errors.organizationName && (
            <p className="mt-1 text-xs text-[var(--color-status-error)]">
              {errors.organizationName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="partner-contact"
            className="block text-xs font-semibold text-[var(--color-ink-charcoal)]"
          >
            Nom du responsable <span aria-hidden="true">*</span>
          </label>
          <input
            id="partner-contact"
            type="text"
            required
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            aria-invalid={Boolean(errors.contactName)}
            className={inputBaseClass}
            placeholder="Nom et fonction"
          />
          {errors.contactName && (
            <p className="mt-1 text-xs text-[var(--color-status-error)]">
              {errors.contactName}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="partner-email"
            className="block text-xs font-semibold text-[var(--color-ink-charcoal)]"
          >
            Email professionnel <span aria-hidden="true">*</span>
          </label>
          <input
            id="partner-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email)}
            className={inputBaseClass}
            placeholder="contact@organisation.org"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-[var(--color-status-error)]">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="partner-phone"
            className="block text-xs font-semibold text-[var(--color-ink-charcoal)]"
          >
            Téléphone <span aria-hidden="true">*</span>
          </label>
          <input
            id="partner-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            className={inputBaseClass}
            placeholder="+229 ..."
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-[var(--color-status-error)]">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="partner-type"
          className="block text-xs font-semibold text-[var(--color-ink-charcoal)]"
        >
          Type de partenariat souhaité <span aria-hidden="true">*</span>
        </label>
        <select
          id="partner-type"
          value={partnershipType}
          onChange={(e) =>
            setPartnershipType(e.target.value as (typeof PARTNERSHIP_TYPES)[number])
          }
          className={inputBaseClass}
        >
          {PARTNERSHIP_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="partner-message"
          className="block text-xs font-semibold text-[var(--color-ink-charcoal)]"
        >
          Objet et description de la collaboration <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="partner-message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(errors.message)}
          className={inputBaseClass}
          placeholder="Présentez les axes de collaboration envisagés, le territoire ou les échéances..."
        />
        {errors.message && (
          <p className="mt-1 text-xs text-[var(--color-status-error)]">
            {errors.message}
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
            J&apos;accepte le traitement de ces données par AFY dans le cadre de
            l&apos;étude de cette proposition de partenariat.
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
        className="inline-flex min-h-[46px] items-center gap-2 rounded-[var(--radius-pill)] bg-[var(--color-brand-violet-deep)] px-6 py-3 font-display text-sm font-semibold text-white transition-colors hover:bg-[var(--color-brand-violet)] disabled:opacity-60"
      >
        <Handshake className="h-4 w-4" aria-hidden="true" />
        <span>
          {status === "submitting"
            ? "Transmission..."
            : "Soumettre la proposition"}
        </span>
      </button>
    </form>
  );
}
