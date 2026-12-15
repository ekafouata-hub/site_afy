import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, Instrument_Serif } from "next/font/google";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { organizationProfile } from "@/data/organization";
import { SITE_URL } from "@/data/site-config";
import { buildOrganizationJsonLd } from "@/lib/seo/structured-data";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-editorial",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${organizationProfile.fullName} — ${organizationProfile.motto}`,
    template: `%s | ${organizationProfile.acronym}`,
  },
  description:
    "ONG béninoise basée à Parakou dédiée à la promotion et à la défense des droits des jeunes, des enfants et des femmes, au plaidoyer auprès des États et au développement durable.",
  keywords: [
    "Action For Youth Rights",
    "AFY",
    "ONG à Parakou",
    "ONG au Bénin",
    "Droits des jeunes au Bénin",
    "Protection des droits des enfants",
    "Promotion des droits des femmes",
    "Paix et sécurité communautaire",
    "Prévention de l'extrémisme violent",
  ],
  openGraph: {
    type: "website",
    locale: "fr_BJ",
    siteName: organizationProfile.fullName,
    title: `${organizationProfile.fullName} — ${organizationProfile.motto}`,
    description: organizationProfile.missionOfficial,
  },
  twitter: {
    card: "summary_large_image",
    title: `${organizationProfile.fullName} — ${organizationProfile.motto}`,
    description: organizationProfile.missionOfficial,
  },
  alternates: {
    canonical: "/",
  },
};

const themeInitScript = `
(function () {
  try {
    var saved = localStorage.getItem('afy-theme');
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (saved === 'dark' || (!saved && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = buildOrganizationJsonLd();

  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${inter.variable} ${instrumentSerif.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-screen flex-col bg-[var(--color-surface-warm)] text-[var(--color-ink-charcoal)] transition-colors duration-200">
        <ThemeProvider>
          <a href="#main-content" className="skip-link">
            Aller au contenu principal
          </a>
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </ThemeProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
