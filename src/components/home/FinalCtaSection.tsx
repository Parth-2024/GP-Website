import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ServiceSlug } from "@/types";
import { FadeInUp } from "@/components/ui/MotionPrimitives";

interface FinalCtaSectionProps {
  headline?: string;
  supportingText?: string;
  buttonLabel?: string;
  preselectedService?: ServiceSlug;
}

export function FinalCtaSection({
  headline = "Let's Build What Moves Tomorrow.",
  supportingText = "Have an idea? Need a technology partner? Looking to automate, innovate or scale? Let's turn your vision into something real.",
  buttonLabel = "Schedule a Consultation",
  preselectedService,
}: FinalCtaSectionProps) {
  const href = preselectedService
    ? `/schedule-consultation?service=${preselectedService}`
    : "/schedule-consultation";

  return (
    <section className="relative overflow-hidden bg-[#0F1B2E] py-20 sm:py-24">
      <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[320px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2878E5]/20 blur-[110px]"
      />
      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <FadeInUp>
          <div className="rounded-3xl border border-[#2878E5]/40 bg-gradient-to-br from-[#14243B] via-[#0F1B2E] to-[#0B1220] px-6 py-12 text-center shadow-2xl shadow-black/40 sm:px-12 sm:py-16">
            <h2 className="font-heading text-3xl font-bold tracking-tight text-[#F4F7FB] sm:text-4xl">
              {headline}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
              {supportingText}
            </p>
            <div className="mt-8 flex justify-center">
              <Link
                href={href}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#2878E5] px-7 py-3.5 text-base font-semibold text-white shadow-[0_0_28px_rgba(40,120,229,0.4)] transition-all hover:bg-[#1E66CC] hover:shadow-[0_0_32px_rgba(33,197,232,0.45)]"
              >
                <span>{buttonLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}
