import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { CompanyIntroSection } from "@/components/home/CompanyIntroSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { FeaturedProjectsSection } from "@/components/home/FeaturedProjectsSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { HomeFaqSection } from "@/components/home/HomeFaqSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: SITE_CONFIG.seo.defaultTitle,
  description: SITE_CONFIG.seo.defaultDescription,
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CompanyIntroSection />
      <ServicesSection />
      <WhyChooseSection />
      <FeaturedProjectsSection />
      <ProcessSection />
      <HomeFaqSection />
      <FinalCtaSection />
    </>
  );
}
