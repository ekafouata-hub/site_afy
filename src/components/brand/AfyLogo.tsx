import React from "react";
import Image from "next/image";

interface AfyLogoProps {
  variant?: "light" | "dark";
  showSubtitle?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

/**
 * Logo officiel d'Action For Youth Rights (AFY) intégré depuis le fichier original.
 * Proportions 720x724 préservées sans déformation ni redessin, avec zone de protection
 * adaptée aux fonds clairs comme aux fonds sombres.
 */
export function AfyLogo({
  variant = "light",
  showSubtitle = true,
  size = "md",
  className = "",
}: AfyLogoProps) {
  const isDarkSurface = variant === "dark";
  const imgSize = size === "lg" ? 56 : size === "sm" ? 40 : 48;

  return (
    <span className={`inline-flex items-center gap-3.5 ${className}`}>
      <span
        className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[var(--radius-control)] border bg-white p-1 ${
          isDarkSurface
            ? "border-white/25 shadow-sm"
            : "border-[var(--color-border-neutral)]"
        }`}
      >
        <Image
          src="/logos/afy-logo.png"
          alt="Logo officiel Action For Youth Rights (AFY)"
          width={imgSize}
          height={imgSize}
          className="h-auto w-auto object-contain"
          style={{ width: imgSize, height: imgSize }}
          priority
        />
      </span>
      <span className="flex flex-col leading-tight">
        <span
          className={`font-display text-base font-extrabold tracking-tight ${
            isDarkSurface ? "text-white" : "text-[var(--color-ink-charcoal)]"
          }`}
        >
          Action For Youth Rights
        </span>
        {showSubtitle && (
          <span
            className={`mt-0.5 text-[0.8125rem] font-semibold tracking-wide ${
              isDarkSurface
                ? "text-[var(--color-brand-orange-on-dark)]"
                : "text-[var(--color-brand-violet)]"
            }`}
          >
            AFY, pour chaque jeune
          </span>
        )}
      </span>
    </span>
  );
}
