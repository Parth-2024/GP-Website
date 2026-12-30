import type { Metadata } from "next";
import Link from "next/link";
import { ClosingCta } from "@/components/site/ClosingCta";
import { PageHero } from "@/components/site/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { SolidSection } from "@/components/ui/Section";
import { SERVICES } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description: "Five technology services from Global Podium Technologies: web and apps, business automation, AI and agent workflows, cloud and custom software, and autonomous infrastructure.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        formation="cloud"
        title="Five services that work as one."
        lead="From a focused business website to a connected AI-enabled operating environment, we help bring the pieces together."
      >
        <ButtonLink href="/schedule-consultation">Schedule a consultation</ButtonLink>
      </PageHero>

      <SolidSection>
        <div className="wrap">
          <h2 className="sr-only">All services</h2>
          {SERVICES.map((s) => (
            <article key={s.slug} className="group relative grid gap-x-12 gap-y-5 border-t border-line py-10 lg:grid-cols-[1.1fr_1.6fr] lg:py-14">
              <div>
                <h3 className="text-3xl transition-[font-stretch] duration-300 group-hover:[font-stretch:125%] md:text-4xl">
                  <Link href={`/services/${s.slug}`} className="after:absolute after:inset-0">{s.title}</Link>
                </h3>
                <p className="mt-3 text-lg text-accent">{s.tagline}</p>
              </div>
              <div>
                <p className="max-w-[60ch] text-soft">{s.shortDescription}</p>
                <ul className="mt-5 grid gap-x-8 gap-y-1.5 sm:grid-cols-2">
                  {s.solutionCategories.map((c) => <li key={c.title}>{c.title}</li>)}
                </ul>
              </div>
            </article>
          ))}
          <p className="border-t border-line pt-10 text-lg">
            Engagements can be scoped as standalone projects or integrated into a broader technology roadmap.
          </p>
        </div>
      </SolidSection>
      <ClosingCta />
    </>
  );
}
