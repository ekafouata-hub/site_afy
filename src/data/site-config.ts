import type { FeatureFlags } from "@/types/cms";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "http://localhost:3000";

export const featureFlags: FeatureFlags = {
  newsModuleEnabled: process.env.NEXT_PUBLIC_FEATURE_NEWS === "true",
  volunteerFormEnabled: process.env.NEXT_PUBLIC_FEATURE_VOLUNTEER !== "false",
  donationsEnabled: process.env.NEXT_PUBLIC_FEATURE_DONATIONS === "true",
};

export const navigationLinks = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/a-propos" },
  { label: "Nos actions", href: "/domaines" },
  { label: "Nos projets", href: "/projets" },
  { label: "Actualités", href: "/actualites" },
  { label: "Partenaires", href: "/partenaires" },
] as const;

export const secondaryNavigationLinks = [
  { label: "Galerie", href: "/galerie" },
  { label: "S'engager", href: "/s-engager" },
  { label: "Contact", href: "/contact" },
] as const;

