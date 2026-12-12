import type { Metadata } from "next";
import { Briefcase } from "lucide-react";
import { PortfolioGallery } from "@/components/portfolio/PortfolioGallery";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { HeroEntrance } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Explore Global Podium Technologies (GP Tech) work and capability categories across Web & App Development, Business Automation, AI & Agent Workflows, Cloud & Custom Software, and Autonomous Infrastructure.",
  alternates: {
    canonical: "/portfolio",
  },
};

export default function PortfolioPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#0B1220] py-16 sm:py-24">
        <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-65" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <HeroEntrance>
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#21C5E8]">
                <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Our Work</span>
              </p>
              <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight text-[#F4F7FB] sm:text-5xl">
                Turning Ideas Into Reliable Digital Systems
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-[#94A3B8]">
                Filter our portfolio by technology practice or request a tailored
                walkthrough relevant to your project goals.
              </p>
            </div>
          </HeroEntrance>
        </div>
      </section>

      <section className="bg-[#F4F7FB] py-16 text-[#0B1220] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PortfolioGallery />
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
