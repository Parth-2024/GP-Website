import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HOMEPAGE_PROCESS_STEPS } from "@/data/process";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeInUp } from "@/components/ui/MotionPrimitives";

export function ProcessSection() {
  return (
    <section className="bg-[#F4F7FB] py-20 text-[#0B1220] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInUp>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="How We Work"
              title="From Idea to Impact."
              description="Five connected stages designed to move your project from initial discovery through reliable launch and ongoing evolution."
              theme="light"
            />
            <Link
              href="/process"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-lg border border-[#DBE4F0] bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1220] transition-colors hover:border-[#2878E5] hover:text-[#2878E5] md:self-auto"
            >
              <span>See Full Process</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </FadeInUp>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {HOMEPAGE_PROCESS_STEPS.map((step, index) => (
            <FadeInUp key={step.stepNumber} delay={index * 0.05}>
              <div className="relative h-full rounded-2xl border border-[#DBE4F0] bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="font-heading text-2xl font-bold text-[#2878E5]">
                    {step.stepNumber}
                  </span>
                  {index < HOMEPAGE_PROCESS_STEPS.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="ml-3 hidden h-px flex-1 bg-[#DBE4F0] lg:block"
                    />
                  )}
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold uppercase tracking-wide text-[#0B1220]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                  {step.description}
                </p>
              </div>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  );
}
