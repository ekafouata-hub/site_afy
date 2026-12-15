import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className = "",
}: SectionHeadingProps) {
  const isDark = tone === "dark";
  const alignment = align === "center" ? "mx-auto text-center" : "text-left";

  return (
    <div className={`max-w-3xl ${alignment} ${className}`}>
      <p
        className={`eyebrow-label ${
          isDark
            ? "text-[var(--color-brand-orange-on-dark)]"
            : "text-[var(--color-brand-orange-accessible)]"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`text-h2 mt-3 font-bold ${
          isDark ? "text-white" : "text-[var(--color-ink-charcoal)]"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed md:text-[1.0625rem] ${
            isDark
              ? "text-[var(--color-ink-on-dark-muted)]"
              : "text-[var(--color-ink-muted)]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

interface BreadcrumbsProps {
  items: { label: string; href?: string }[];
  tone?: "light" | "dark";
}

export function Breadcrumbs({ items, tone = "light" }: BreadcrumbsProps) {
  const isDark = tone === "dark";

  return (
    <nav aria-label="Fil d'Ariane" className="mb-5">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-xs font-medium ${
          isDark
            ? "text-[var(--color-ink-on-dark-muted)]"
            : "text-[var(--color-ink-muted)]"
        }`}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.label} className="inline-flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
              )}
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={`transition-colors ${
                    isDark ? "hover:text-white" : "hover:text-[var(--color-ink-charcoal)]"
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={isDark ? "text-white" : "text-[var(--color-ink-charcoal)]"}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

