"use client";

import React, { useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";
import { contactFormSchema } from "@/lib/validation/forms";
import { FormFeedback, inputBaseClass } from "@/components/forms/FormShared";

export function ContactForm() {
  const startedAtRef = useRef<number>(0);

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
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
      fullName,
      email,
      subject,
      message,
      consent,
      honeypot,
      startedAt: startedAtRef.current,
    };

    const parsed = contactFormSchema.safeParse(payload);
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || "form");
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      setStatus("error");
      setFeedback("Veuillez corriger les champs signalés ci-dessous.");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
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
          data.message ||
            "L'envoi n'a pas pu aboutir. Veuillez vérifier vos informations ou nous écrire par email."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data.message || "Votre message a bien été enregistré par Action For Youth Rights."
      );
      setFullName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setConsent(false);
      startedAtRef.current = Date.now();
    } catch {
      setStatus("error");
      setFeedback(
        "Erreur réseau lors de la transmission. Vous pouvez aussi écrire directement à actionforyouthrights@gmail.com."
      );
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Champ anti-spam invisible */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Ne pas remplir</label>
        <input
          id="contact-website"
          name="website"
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
            htmlFor="contact-fullName"
            className="block text-xs font-semibold text-[var(--color-ink-charcoal)]"
          >
            Nom complet <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-fullName"
            name="fullName"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "err-contact-name" : undefined}
            placeholder="Votre nom et prénom"
            className={inputBaseClass}
          />
          {errors.fullName && (
            <p id="err-contact-name" className="mt-1 text-xs text-[var(--color-status-error)]">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold text-[var(--color-ink-charcoal)]"
          >
            Adresse email <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "err-contact-email" : undefined}
            placeholder="nom@organisation.org"
            className={inputBaseClass}
          />
          {errors.email && (
            <p id="err-contact-email" className="mt-1 text-xs text-[var(--color-status-error)]">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="block text-xs font-semibold text-[var(--color-ink-charcoal)]"
        >
          Sujet <span aria-hidden="true">*</span>
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? "err-contact-subject" : undefined}
          placeholder="Objet de votre prise de contact"
          className={inputBaseClass}
        />
        {errors.subject && (
          <p id="err-contact-subject" className="mt-1 text-xs text-[var(--color-status-error)]">
            {errors.subject}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold text-[var(--color-ink-charcoal)]"
        >
          Message <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "err-contact-message" : undefined}
          placeholder="Précisez votre demande ou le contexte de votre prise de contact..."
          className={inputBaseClass}
        />
        {errors.message && (
          <p id="err-contact-message" className="mt-1 text-xs text-[var(--color-status-error)]">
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
            aria-invalid={Boolean(errors.consent)}
            className="mt-0.5 h-4 w-4 rounded border-[var(--color-border-strong)] accent-[var(--color-brand-violet)]"
          />
          <span>
            J&apos;accepte que les informations saisies soient traitées par Action
            For Youth Rights (AFY) uniquement pour répondre à ma demande,
            conformément à la{" "}
            <a
              href="/politique-de-confidentialite"
              className="font-semibold text-[var(--color-brand-violet)] underline"
            >
              politique de confidentialité
            </a>
            .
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
        <Send className="h-4 w-4" aria-hidden="true" />
        <span>
          {status === "submitting" ? "Envoi en cours..." : "Envoyer le message"}
        </span>
      </button>
    </form>
  );
}
