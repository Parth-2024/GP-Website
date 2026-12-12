import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass } from "lucide-react";
import { SERVICES } from "@/data/services";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { FadeInUp, HeroEntrance } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Global Podium Technologies (GP Tech) service verticals: Web & App Development, Business Automation, AI & Agent Workflows, Cloud & Custom Software, and Autonomous Infrastructure.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesOverviewPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0B1220] py-16 sm:py-24">
        <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-65" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/3 h-[340px] w-[520px] rounded-full bg-[#2878E5]/15 blur-[110px]"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <HeroEntrance>
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#21C5E8]">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Our Services — What We Do</span>
              </p>
              <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight text-[#F4F7FB] sm:text-5xl">
                Build, Automate and Scale Your Ideas and Operations
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-[#94A3B8]">
                A comprehensive suite of technology services across five core
                verticals. From a focused business website to a connected
                AI-enabled operating environment, we help bring the pieces
                together.
              </p>
            </div>
          </HeroEntrance>
        </div>
      </section>

      {/* Five Official Service Verticals */}
      <section className="bg-[#F4F7FB] py-16 text-[#0B1220] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInUp>
            <SectionHeader
              eyebrow="Five Core Verticals"
              title="Explore Each Service Vertical"
              description="Engagements can be scoped as standalone projects or integrated into a broader technology roadmap."
              theme="light"
            />
          </FadeInUp>

          <div className="mt-12 space-y-6">
            {SERVICES.map((service, idx) => (
              <FadeInUp key={service.slug} delay={idx * 0.04}>
                <div className="grid grid-cols-1 gap-6 rounded-2xl border border-[#DBE4F0] bg-white p-7 shadow-sm transition-shadow hover:shadow-md lg:grid-cols-12 lg:items-center lg:p-8">
                  <div className="lg:col-span-6">
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0B1220] text-[#21C5E8]">
                        <ServiceIcon name={service.icon} className="h-6 w-6" />
                      </span>
                      <div>
                        <span className="text-xs font-bold uppercase tracking-widest text-[#2878E5]">
                          Vertical {service.verticalNumber}
                        </span>
                        <h2 className="font-heading text-2xl font-bold text-[#0B1220]">
                          {service.title}
                        </h2>
                        <p className="text-sm font-medium text-[#2878E5]">
                          {service.tagline}
                        </p>
                      </div>
                    </div>
                    <p className="mt-4 text-base leading-relaxed text-[#334155]">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="lg:col-span-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                      Highlighted Capabilities
                    </p>
                    <ul className="mt-2.5 grid grid-cols-1 gap-1.5 text-sm text-[#334155] sm:grid-cols-2 lg:grid-cols-1">
                      {service.solutionCategories.slice(0, 4).map((cat) => (
                        <li key={cat.title} className="flex items-center gap-2">
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-[#2878E5]"
                            aria-hidden="true"
                          />
                          <span>{cat.title}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col gap-3 lg:col-span-2 lg:items-end">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#0B1220] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#14243B] lg:w-auto"
                    >
                      <span>Explore Vertical</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href={`/schedule-consultation?service=${service.slug}`}
                      className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg border border-[#2878E5]/40 px-4 py-2.5 text-sm font-semibold text-[#2878E5] transition-colors hover:bg-[#2878E5]/10 lg:w-auto"
                    >
                      Request Consultation
                    </Link>
                  </div>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* Client-Focused Approach */}
      <section className="bg-[#0B1220] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInUp>
            <SectionHeader
              eyebrow="Technology Grounded in Business Outcomes"
              title="Standalone Projects or Integrated Roadmaps"
              description="We align the right combination of software, automation, AI, and infrastructure to your business objective."
              theme="dark"
            />
          </FadeInUp>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                title: "Business-First Thinking",
                text: "Every technical choice is anchored to measurable operational and business value.",
              },
              {
                title: "Connected Ecosystem",
                text: "Web apps, CRM/ERP automations, AI agents, and cloud infrastructure are engineered to work together.",
              },
              {
                title: "Built to Evolve",
                text: "Scalable foundations allow your technology stack to grow seamlessly alongside your organisation.",
              },
            ].map((item, idx) => (
              <FadeInUp key={item.title} delay={idx * 0.05}>
                <div className="h-full rounded-2xl border border-[#94A3B8]/20 bg-[#14243B]/75 p-7">
                  <h3 className="font-heading text-xl font-bold text-[#F4F7FB]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                    {item.text}
                  </p>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection
        headline="Ready to Build, Automate or Scale?"
        supportingText="Share your requirements, and let's explore the right way to build it."
      />
    </>
  );
}
