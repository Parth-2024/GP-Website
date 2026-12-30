import type { Metadata } from "next";
import Link from "next/link";
import { ProcessScroller } from "@/components/home/ProcessScroller";
import { ServiceRail } from "@/components/home/ServiceRail";
import { ClosingCta } from "@/components/site/ClosingCta";
import { ButtonLink } from "@/components/ui/Button";
import { Faq } from "@/components/ui/Faq";
import { SolidSection, StageSection } from "@/components/ui/Section";
import { TiltCard } from "@/components/ui/TiltCard";
import { HOMEPAGE_FAQS } from "@/data/faqs";
import { SERVICES } from "@/data/services";
import { REASONS } from "@/data/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const STATEMENT =
  "We bring together software engineering, artificial intelligence, intelligent automation and cloud infrastructure to create solutions that simplify operations, improve efficiency and unlock new possibilities.";

export default function HomePage() {
  const words = STATEMENT.split(" ");
  return (
    <>
      <StageSection formation="emblem" side="right" className="scrim flex min-h-svh items-end md:items-center">
        <div className="wrap pt-28 pb-12 md:pb-16">
          <h1 className="display max-w-[11ch]">
            {["Technology", "partner for", "a smarter", "tomorrow."].map((line, i) => (
              <span key={line} className="line" style={{ "--i": i } as React.CSSProperties}>
                <span>{line} </span>
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-[42ch] text-lg text-soft md:text-xl">
            We help businesses, organisations and emerging ventures build, automate and scale.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/schedule-consultation">Schedule a consultation</ButtonLink>
            <ButtonLink href="#services" variant="outline">See what we do</ButtonLink>
          </div>
        </div>
      </StageSection>

      <StageSection formation="field" className="statement flex min-h-[130svh] items-center" aria-label="What we bring together">
        <div className="wrap">
          <p className="max-w-[25ch] text-[clamp(1.75rem,4.3vw,3.9rem)] leading-[1.16] font-medium tracking-tight md:max-w-[27ch]">
            {words.map((word, i) => (
              <span key={i} className="word" style={{ "--at": (i / words.length).toFixed(3) } as React.CSSProperties}>
                {word}{" "}
              </span>
            ))}
          </p>
        </div>
      </StageSection>

      <div id="services" className="relative">
        <ServiceRail />
        {SERVICES.map((service, i) => {
          const left = i % 2 === 1;
          return (
            <StageSection
              key={service.slug}
              id={service.slug}
              formation={service.formation}
              side={left ? "left" : "right"}
              aria-labelledby={`${service.slug}-title`}
              className="scrim min-h-[135svh]"
            >
              <div className="sticky top-0 flex min-h-svh items-end md:items-center">
                <div className="wrap pt-24 pb-10">
                  <div className={cn("max-w-lg", left && "md:ml-auto xl:mr-10")}>
                    <h2 id={`${service.slug}-title`} className="title">{service.title}</h2>
                    <p className="mt-3 text-lg text-accent md:text-xl">{service.tagline}</p>
                    <p className="mt-5 hidden max-w-[52ch] text-soft sm:block">{service.shortDescription}</p>
                    <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
                      {service.solutionCategories.slice(0, 4).map((c) => (
                        <li key={c.title} className="border-t border-line py-2.5">{c.title}</li>
                      ))}
                    </ul>
                    <Link href={`/services/${service.slug}`} className="underlined mt-6 inline-block font-semibold">
                      Explore {service.title}
                    </Link>
                  </div>
                </div>
              </div>
            </StageSection>
          );
        })}
      </div>

      <StageSection formation="field" className="flex min-h-svh items-center py-24">
        <div className="wrap">
          <h2 className="title max-w-[18ch]">Technology grounded in business outcomes.</h2>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {REASONS.map((reason) => (
              <TiltCard key={reason.title} className="glass flex min-h-52 flex-col justify-between gap-8 p-6">
                <h3 className="text-xl">{reason.title}</h3>
                <p className="text-soft">{reason.description}</p>
              </TiltCard>
            ))}
          </div>
        </div>
      </StageSection>

      <ProcessScroller />

      <SolidSection>
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.7fr]">
          <h2 className="title rise max-w-[10ch] self-start lg:sticky lg:top-32">Questions we often hear</h2>
          <Faq items={HOMEPAGE_FAQS} name="home" />
        </div>
      </SolidSection>

      <ClosingCta />
    </>
  );
}
