import type { Metadata } from "next";
import { Compass, Eye, HeartHandshake, ShieldCheck, UserCheck } from "lucide-react";
import {
  ABOUT_PAGE_CONTENT,
  COMPANY_INTRO_CONTENT,
  SITE_CONFIG,
  WHY_CHOOSE_VALUES,
} from "@/data/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { FadeInUp, HeroEntrance } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Global Podium Technologies (GP Tech), a Global Podium Group Company—our vision, four core pillars, leadership, and outcome-driven engineering approach.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  const { leadership, parentGroup } = SITE_CONFIG;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0B1220] py-16 sm:py-24">
        <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-65" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <HeroEntrance>
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#21C5E8]">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                <span>About Global Podium Technologies • {parentGroup}</span>
              </p>
              <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight text-[#F4F7FB] sm:text-5xl">
                {ABOUT_PAGE_CONTENT.heroTitle}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-[#94A3B8]">
                {ABOUT_PAGE_CONTENT.heroSubtitle}
              </p>
            </div>
          </HeroEntrance>
        </div>
      </section>

      {/* Company Introduction, Vision & 4 Pillars */}
      <section className="bg-[#F4F7FB] py-16 text-[#0B1220] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <FadeInUp>
                <SectionHeader
                  eyebrow="Company Profile"
                  title="Build | Automate | Innovate | Scale"
                  theme="light"
                />
                <div className="mt-6 space-y-4 text-base leading-relaxed text-[#334155] sm:text-lg">
                  {ABOUT_PAGE_CONTENT.introduction.map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                </div>

                {/* Verified Leadership Card */}
                <div className="mt-8 rounded-2xl border border-[#DBE4F0] bg-white p-6 shadow-sm">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1220] text-[#21C5E8]">
                      <UserCheck className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#2878E5]">
                        Leadership
                      </p>
                      <h2 className="font-heading text-xl font-bold text-[#0B1220]">
                        {leadership.name}
                      </h2>
                      <p className="text-sm text-[#475569]">
                        {leadership.role} • {leadership.organization}
                      </p>
                    </div>
                  </div>
                </div>
              </FadeInUp>
            </div>

            <div className="space-y-6 lg:col-span-6">
              <FadeInUp delay={0.05}>
                <div className="rounded-2xl border border-[#DBE4F0] bg-white p-7 shadow-sm">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#2878E5]/10 text-[#2878E5]">
                      <Eye className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h2 className="font-heading text-xl font-bold text-[#0B1220]">
                      {ABOUT_PAGE_CONTENT.vision.title}
                    </h2>
                  </div>
                  <p className="mt-3 font-heading text-lg font-semibold leading-snug text-[#0B1220]">
                    {ABOUT_PAGE_CONTENT.vision.statement}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#334155] sm:text-base">
                    {ABOUT_PAGE_CONTENT.vision.approachNote}
                  </p>
                </div>
              </FadeInUp>

              <FadeInUp delay={0.1}>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {COMPANY_INTRO_CONTENT.fourPillars.map((pillar) => (
                    <div
                      key={pillar.title}
                      className="rounded-xl border border-[#DBE4F0] bg-white p-5 shadow-sm"
                    >
                      <p className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-[#2878E5]">
                        {pillar.title}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
                        {pillar.description}
                      </p>
                    </div>
                  ))}
                </div>
              </FadeInUp>
            </div>
          </div>
        </div>
      </section>

      {/* Why Partner With Us */}
      <section className="bg-[#0B1220] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInUp>
            <SectionHeader
              eyebrow="Why Partner With Us"
              title="Technology Grounded in Business Outcomes"
              description="Our core principles guide how we scope requirements, engineer systems, and support clients."
              theme="dark"
            />
          </FadeInUp>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_VALUES.map((value, idx) => (
              <FadeInUp key={value.id} delay={idx * 0.05}>
                <div className="h-full rounded-2xl border border-[#94A3B8]/20 bg-[#14243B]/75 p-7">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#2878E5]/15 font-heading text-sm font-bold text-[#21C5E8]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-bold text-[#F4F7FB]">
                    {value.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                    {value.description}
                  </p>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Philosophy */}
      <section className="bg-[#F4F7FB] py-16 text-[#0B1220] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInUp>
            <SectionHeader
              eyebrow="Our Approach"
              title="Outcome-Focused Technology Delivery"
              theme="light"
            />
          </FadeInUp>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {ABOUT_PAGE_CONTENT.approachPillars.map((pillar, idx) => (
              <FadeInUp key={pillar.title} delay={idx * 0.05}>
                <div className="h-full rounded-2xl border border-[#DBE4F0] bg-white p-7 shadow-sm">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#2878E5]/10 text-[#2878E5]">
                    {idx === 0 ? (
                      <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                    ) : idx === 1 ? (
                      <Compass className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                    )}
                  </div>
                  <h3 className="mt-4 font-heading text-xl font-bold text-[#0B1220]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#334155] sm:text-base">
                    {pillar.description}
                  </p>
                </div>
              </FadeInUp>
            ))}
          </div>

          <FadeInUp delay={0.1}>
            <div className="mt-12 rounded-2xl border border-dashed border-[#94A3B8]/60 bg-white/80 p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2878E5]">
                Additional Configuration Placeholders
              </p>
              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                {ABOUT_PAGE_CONTENT.editableCompanyPlaceholders.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-[#DBE4F0] bg-[#F4F7FB] p-4"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#2878E5]">
                      {item.status}
                    </p>
                    <h3 className="mt-1 font-heading text-base font-bold text-[#0B1220]">
                      {item.label}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                      {item.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </FadeInUp>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
