export default function Loading() {
  return (
    <div
      className="container-institutional py-20"
      role="status"
      aria-live="polite"
      aria-label="Chargement du contenu"
    >
      <div className="animate-pulse space-y-6">
        <div className="h-4 w-44 rounded bg-[var(--color-surface-soft)]" />
        <div className="h-12 w-3/4 rounded bg-[var(--color-surface-soft)]" />
        <div className="h-5 w-1/2 rounded bg-[var(--color-surface-soft)]" />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="h-48 rounded-[var(--radius-card)] bg-[var(--color-surface-soft)]" />
          <div className="h-48 rounded-[var(--radius-card)] bg-[var(--color-surface-soft)]" />
          <div className="h-48 rounded-[var(--radius-card)] bg-[var(--color-surface-soft)]" />
        </div>
      </div>
    </div>
  );
}

