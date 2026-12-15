import type { Metadata } from "next";
import { cmsRepository } from "@/lib/cms/repository";
import {
  HeroSection,
  PresentationSection,
} from "@/components/sections/HomePrimarySections";
import { InteractiveDomainsSection } from "@/components/sections/InteractiveDomainsSection";
import { FeaturedProjectShowcase } from "@/components/sections/FeaturedProjectShowcase";
import { PartnersMarquee } from "@/components/sections/PartnersMarquee";
import {
  ApproachSection,
  VisionValuesSection,
  GovernanceSection,
  NewsPreviewSection,
  EngagementCtaSection,
} from "@/components/sections/HomeInstitutionalSections";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Action For Youth Rights (AFY) — ONG béninoise pour les droits des jeunes",
  description:
    "Site institutionnel officiel d'Action For Youth Rights (AFY). Promotion et défense des droits des jeunes, des enfants et des femmes à Parakou et au Bénin.",
};

export default async function HomePage() {
  const domains = cmsRepository.getDomains();
  const featuredProject = cmsRepository.getFeaturedProject();
  const governance = cmsRepository.getGovernance();
  const donors = cmsRepository.getDonors();
  const partners = cmsRepository.getPartners();
  const articles = await cmsRepository.getNewsArticles();

  return (
    <>
      <HeroSection />
      <PresentationSection />
      <InteractiveDomainsSection domains={domains} />
      {featuredProject && <FeaturedProjectShowcase project={featuredProject} />}
      <ApproachSection />
      <VisionValuesSection />
      <GovernanceSection members={governance} />
      <PartnersMarquee donors={donors} partners={partners} />
      <NewsPreviewSection articles={articles} />
      <EngagementCtaSection />
    </>
  );
}
