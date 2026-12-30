import { StageSection } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { SITE } from "@/data/site";
import type { ServiceSlug } from "@/types";

interface ClosingCtaProps {
  title?: string;
  label?: string;
  service?: ServiceSlug;
}

export function ClosingCta({ title = "Let’s build what moves tomorrow.", label = "Schedule a consultation", service }: ClosingCtaProps) {
  return (
    <StageSection formation="sunrise" tone="light" side="center" className="flex min-h-svh items-start">
      <div className="wrap pt-28 text-center md:pt-30">
        <h2 className="title rise mx-auto max-w-[18ch]">{title}</h2>
        <p className="mx-auto mt-5 max-w-[46ch] text-lg text-soft">
          Share your requirements, and let’s explore the right way to build it.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
          <ButtonLink href={service ? `/schedule-consultation?service=${service}` : "/schedule-consultation"}>{label}</ButtonLink>
          <a className="underlined font-semibold" href={`mailto:${SITE.email}`}>Or email us</a>
        </div>
      </div>
    </StageSection>
  );
}
