import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Layers, Lightbulb, Wrench } from "lucide-react";
import { ServiceDefinition } from "@/types";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { ServiceHeroVisual } from "@/components/ui/TechVisuals";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Accordion } from "@/components/ui/Accordion";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { FadeInUp, HeroEntrance } from "@/components/ui/MotionPrimitives";

interface ServiceDetailTemplateProps {
  service: ServiceDefinition;
}

export function ServiceDetailTemplate({ service }: ServiceDetailTemplateProps) {
  const consultationHref = `/schedule-consultation?service=${service.slug}`;

  return (
    <>
      {/* 1. Service-Specific Hero Section */}
      <section className="relative overflow-hidden bg-[#0B1220] py-16 sm:py-24">
        <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-65" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 h-[340px] w-[520px] rounded-full bg-[#2878E5]/15 blur-[110px]"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <HeroEntrance>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#94A3B8] transition-colors hover:text-[#21C5E8]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>All Services</span>
            </Link>
          </HeroEntrance>

          <div className="mt-8 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <HeroEntrance delay={0.05}>
                <div className="inline-flex items-center gap-2.5 rounded-full border border-[#2878E5]/40 bg-[#14243B] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#21C5E8]">
                  <ServiceIcon name={service.icon} className="h-4 w-4" />
                  <span>Service Vertical / {service.verticalNumber}</span>
                </div>
                <h1 className="mt-5 font-heading text-3xl font-bold leading-tight text-[#F4F7FB] sm:text-5xl">
                  {service.title}
                </h1>
                <p className="mt-3 text-base font-semibold text-[#21C5E8] sm:text-lg">
                  {service.tagline}
                </p>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
                  {service.heroDescription}
                </p>
                <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                  <Link
                    href={consultationHref}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#2878E5] px-6 py-3 text-base font-semibold text-white shadow-[0_0_24px_rgba(40,120,229,0.35)] transition-all hover:bg-[#1E66CC]"
                  >
                    <span>{service.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/process"
                    className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-[#94A3B8]/30 bg-[#14243B]/70 px-6 py-3 text-base font-semibold text-[#F4F7FB] transition-colors hover:border-[#21C5E8]/60 hover:text-[#21C5E8]"
                  >
                    See How We Work
                  </Link>
                </div>
              </HeroEntrance>
            </div>

            <div className="lg:col-span-5">
              <HeroEntrance delay={0.12}>
                <ServiceHeroVisual variant={service.visualVariant} />
              </HeroEntrance>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Service Introduction */}
      <section className="bg-[#F4F7FB] py-16 text-[#0B1220] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInUp>
            <div className="grid grid-cols-1 gap-8 rounded-2xl border border-[#DBE4F0] bg-white p-8 shadow-sm lg:grid-cols-12 lg:p-10">
              <div className="lg:col-span-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2878E5]">
                  Overview
                </p>
                <h2 className="mt-2 font-heading text-2xl font-bold text-[#0B1220] sm:text-3xl">
                  Built Around Practical Outcomes
                </h2>
              </div>
              <div className="lg:col-span-8">
                <p className="text-base leading-relaxed text-[#334155] sm:text-lg">
                  {service.introduction}
                </p>
                <p className="mt-4 rounded-xl border border-[#DBE4F0] bg-[#F4F7FB] px-4 py-3 text-sm font-medium text-[#14243B]">
                  {service.engagementNote}
                </p>
              </div>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* 3. Problems This Service Solves */}
      <section className="bg-[#0B1220] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInUp>
            <SectionHeader
              eyebrow="Challenges We Address"
              title="Problems This Service Can Solve"
              description="Common operational, product, and technical bottlenecks our engagements help resolve."
              theme="dark"
            />
          </FadeInUp>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {service.problemsSolved.map((problem, idx) => (
              <FadeInUp key={problem.title} delay={idx * 0.05}>
                <div className="h-full rounded-2xl border border-[#94A3B8]/20 bg-[#14243B]/75 p-7">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#2878E5]/15 font-heading text-sm font-bold text-[#21C5E8]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-bold text-[#F4F7FB]">
                    {problem.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                    {problem.description}
                  </p>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Relevant Solution Categories */}
      <section className="bg-[#F4F7FB] py-16 text-[#0B1220] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInUp>
            <SectionHeader
              eyebrow="Service Capabilities"
              title="Capabilities Within This Vertical"
              description="Modular capabilities we tailor to your goals, scoped standalone or as part of a broader roadmap."
              theme="light"
            />
          </FadeInUp>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.solutionCategories.map((cat, idx) => (
              <FadeInUp key={cat.title} delay={idx * 0.04}>
                <div className="flex h-full flex-col rounded-2xl border border-[#DBE4F0] bg-white p-6 shadow-sm">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#2878E5]/10 text-[#2878E5]">
                      <Layers className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="font-heading text-lg font-bold text-[#0B1220]">
                      {cat.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                    {cat.description}
                  </p>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Technologies & Tools (Editable / Configurable Scope) + 6. Use Cases */}
      <section className="bg-[#0E1728] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Technical Foundations */}
            <div className="lg:col-span-5">
              <FadeInUp>
                <div className="rounded-2xl border border-[#2878E5]/30 bg-[#14243B]/80 p-7 sm:p-8">
                  <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#21C5E8]">
                    <Wrench className="h-4 w-4" aria-hidden="true" />
                    <span>Technical Approach</span>
                  </div>
                  <h2 className="mt-3 font-heading text-2xl font-bold text-[#F4F7FB]">
                    Architecture &amp; Tooling Focus
                  </h2>
                  {service.technologyAreas.map((area) => (
                    <div key={area.group} className="mt-5">
                      <p className="text-sm font-semibold text-[#F4F7FB]">
                        {area.group}
                      </p>
                      <ul className="mt-3 space-y-2.5">
                        {area.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2.5 text-sm text-[#94A3B8]"
                          >
                            <CheckCircle2
                              className="h-4 w-4 shrink-0 text-[#21C5E8]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      {area.note && (
                        <p className="mt-4 rounded-lg border border-[#94A3B8]/15 bg-[#0B1220]/70 p-3 text-xs leading-relaxed text-[#94A3B8]">
                          {area.note}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </FadeInUp>
            </div>

            {/* Possible Applications and Use Cases */}
            <div className="lg:col-span-7">
              <FadeInUp delay={0.08}>
                <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#21C5E8]">
                  <Lightbulb className="h-4 w-4" aria-hidden="true" />
                  <span>Applications</span>
                </div>
                <h2 className="mt-3 font-heading text-2xl font-bold text-[#F4F7FB] sm:text-3xl">
                  Possible Applications &amp; Use Cases
                </h2>
                <div className="mt-6 space-y-4">
                  {service.useCases.map((useCase) => (
                    <div
                      key={useCase.title}
                      className="rounded-xl border border-[#94A3B8]/20 bg-[#14243B]/60 p-6"
                    >
                      <h3 className="font-heading text-lg font-bold text-[#F4F7FB]">
                        {useCase.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                        {useCase.scenario}
                      </p>
                    </div>
                  ))}
                </div>
              </FadeInUp>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Relevant FAQ Questions */}
      <section className="bg-[#F4F7FB] py-16 text-[#0B1220] sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FadeInUp>
            <SectionHeader
              eyebrow="Service FAQ"
              title={`Questions About ${service.shortTitle}`}
              align="center"
              theme="light"
            />
          </FadeInUp>
          <FadeInUp delay={0.06} className="mt-10">
            <Accordion items={service.faqs} theme="light" />
          </FadeInUp>
        </div>
      </section>

      {/* 8. Contextual Consultation CTA */}
      <FinalCtaSection
        headline={`Ready to Explore ${service.shortTitle}?`}
        supportingText="Share your project context and preferred consultation window. Our team will review your requirements and get back to you to confirm an appointment."
        buttonLabel={service.ctaLabel}
        preselectedService={service.slug}
      />
    </>
  );
}
