import React from "react";

interface FormFeedbackProps {
  status: "idle" | "submitting" | "success" | "error";
  message: string | null;
}

export function FormFeedback({ status, message }: FormFeedbackProps) {
  if (!message || (status !== "success" && status !== "error")) {
    return null;
  }

  const isSuccess = status === "success";
  return (
    <div
      role={isSuccess ? "status" : "alert"}
      aria-live="polite"
      className={`rounded-[var(--radius-control)] border px-4 py-3.5 text-sm leading-relaxed ${
        isSuccess
          ? "border-[var(--color-status-success-border)] bg-[var(--color-status-success-bg)] text-[var(--color-status-success)]"
          : "border-[var(--color-status-error-border)] bg-[var(--color-status-error-bg)] text-[var(--color-status-error)]"
      }`}
    >
      {message}
    </div>
  );
}

export const inputBaseClass =
  "mt-1.5 w-full rounded-[var(--radius-control)] border border-[var(--color-border-strong)] bg-[var(--color-surface-warm)] px-3.5 py-2.5 text-sm text-[var(--color-ink-charcoal)] placeholder:text-[var(--color-ink-muted)] transition-colors focus:border-[var(--color-brand-violet)] focus:bg-[var(--color-surface-card)] focus:outline-none";

