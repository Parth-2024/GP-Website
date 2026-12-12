import type { Metadata } from "next";
import { CheckCircle2, Workflow } from "lucide-react";
import { DETAILED_PROCESS_STAGES } from "@/data/process";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { FadeInUp, HeroEntrance } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = {
  title: "Our Process",
  description:
    "How Global Podium Technologies (GP Tech) works from idea to impact: Discover, Strategise, Build, Deploy, and Evolve.",
  alternates: {
    canonical: "/process",
  },
};

export default function ProcessPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#0B1220] py-16 sm:py-24">
        <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-65" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <HeroEntrance>
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#21C5E8]">
                <Workflow className="h-3.5 w-3.5" aria-hidden="true" />
                <span>How We Work</span>
              </p>
              <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight text-[#F4F7FB] sm:text-5xl">
                From Idea to Impact.
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-[#94A3B8]">
                Every Global Podium Technologies engagement follows five
                structured stages—Discover, Strategise, Build, Deploy, and
                Evolve—to turn ideas into reliable, scalable systems.
              </p>
            </div>
          </HeroEntrance>
        </div>
      </section>

      {/* Connected 5-Stage Process Timeline */}
      <section className="bg-[#F4F7FB] py-16 text-[#0B1220] sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <FadeInUp>
            <SectionHeader
              eyebrow="Five-Stage Delivery Framework"
              title="Discover • Strategise • Build • Deploy • Evolve"
              description="Each stage keeps technology decisions aligned with your real business objectives."
              theme="light"
            />
          </FadeInUp>

          <div className="relative mt-14 space-y-8 before:absolute before:bottom-6 before:left-6 before:top-6 before:hidden before:w-0.5 before:bg-[#CBD5E1] sm:before:block">
            {DETAILED_PROCESS_STAGES.map((stage, idx) => (
              <FadeInUp key={stage.stepNumber} delay={idx * 0.05}>
                <div className="relative flex flex-col gap-5 sm:pl-16">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-[#2878E5] bg-[#0B1220] font-heading text-sm font-bold text-[#21C5E8] shadow-sm sm:absolute sm:left-0 sm:top-0">
                    {stage.stepNumber}
                  </div>

                  <div className="rounded-2xl border border-[#DBE4F0] bg-white p-7 shadow-sm">
                    <h2 className="font-heading text-2xl font-bold uppercase tracking-wide text-[#0B1220]">
                      {stage.title}
                    </h2>
                    <p className="mt-1.5 text-sm font-semibold text-[#2878E5]">
                      {stage.shortDescription}
                    </p>
                    <p className="mt-3 text-base leading-relaxed text-[#334155]">
                      {stage.detailedDescription}
                    </p>

                    <div className="mt-5 border-t border-[#E2E8F0] pt-4">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                        Key Stage Outputs
                      </p>
                      <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {stage.keyOutputs.map((output) => (
                          <li
                            key={output}
                            className="flex items-start gap-2 text-sm text-[#334155]"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#2878E5]"
                              aria-hidden="true"
                            />
                            <span>{output}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection
        headline="Ready to Start With Step 01: Discover?"
        supportingText="Share your requirements, and let's explore the right way to build it."
      />
    </>
  );
}
