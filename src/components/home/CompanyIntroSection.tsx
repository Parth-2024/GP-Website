import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { COMPANY_INTRO_CONTENT } from "@/data/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeInUp } from "@/components/ui/MotionPrimitives";

export function CompanyIntroSection() {
  return (
    <section className="bg-[#F4F7FB] py-20 text-[#0B1220] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <FadeInUp>
              <SectionHeader
                eyebrow={COMPANY_INTRO_CONTENT.eyebrow}
                title={COMPANY_INTRO_CONTENT.heading}
                theme="light"
              />
              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#334155] sm:text-lg">
                {COMPANY_INTRO_CONTENT.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-8">
                <Link
                  href={COMPANY_INTRO_CONTENT.linkHref}
                  className="inline-flex min-h-[44px] items-center gap-2 font-heading text-base font-semibold text-[#2878E5] transition-colors hover:text-[#14243B]"
                >
                  <span>{COMPANY_INTRO_CONTENT.linkLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </FadeInUp>
          </div>

          <div className="lg:col-span-6">
            <FadeInUp delay={0.1}>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {COMPANY_INTRO_CONTENT.fourPillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-[#DBE4F0] bg-white p-6 shadow-sm"
                  >
                    <p className="font-heading text-sm font-bold uppercase tracking-[0.14em] text-[#2878E5]">
                      {pillar.title}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#334155]">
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
  );
}
