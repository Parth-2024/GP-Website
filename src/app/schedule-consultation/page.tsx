import type { Metadata } from "next";
import { Suspense } from "react";
import { ConsultationForm } from "@/components/ConsultationForm";
import { SolidSection } from "@/components/ui/Section";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Schedule a consultation",
  description: `Request a consultation with ${SITE.name}. Choose a service, a preferred date and a time window.`,
  alternates: { canonical: "/schedule-consultation" },
};

export default function SchedulePage() {
  return (
    <SolidSection className="pt-32! md:pt-40!">
      <div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.7fr]">
        <div className="self-start lg:sticky lg:top-32">
          <h1 className="text-[clamp(2.3rem,4vw,3.6rem)]">Schedule a consultation</h1>
          <p className="mt-5 max-w-[40ch] text-lg text-soft">Tell us what you need and when suits you. We will reply by email to confirm a time.</p>
          <p className="mt-6 max-w-[40ch]">
            Prefer to talk first? Call <a className="underlined font-semibold whitespace-nowrap" href={`tel:${SITE.phone.replace(/\s/g, "")}`}>{SITE.phone}</a>.
          </p>
        </div>
        <Suspense fallback={<div className="min-h-[60rem]" />}>
          <ConsultationForm />
        </Suspense>
      </div>
    </SolidSection>
  );
}
