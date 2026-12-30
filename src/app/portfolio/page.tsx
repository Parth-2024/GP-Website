import type { Metadata } from "next";
import Link from "next/link";
import { ClosingCta } from "@/components/site/ClosingCta";
import { PageHero } from "@/components/site/PageHero";
import { SolidSection } from "@/components/ui/Section";
import { TiltCard } from "@/components/ui/TiltCard";
import { PROJECTS } from "@/data/projects";
import { SERVICES } from "@/data/services";

export const metadata: Metadata = {
  title: "Use cases",
  description: "Fifteen situations Global Podium Technologies can help with, across web, automation, AI, software and infrastructure.",
  alternates: { canonical: "/portfolio" },
};

export default function UseCasesPage() {
  return (
    <>
      <PageHero
        formation="infra"
        title="What we could build for you."
        lead="Fifteen situations we can help with. They are examples of the work we take on, not client case studies."
      />

      {/* Appears once approved client projects are added to src/data/projects.ts */}
      {PROJECTS.length > 0 && (
        <SolidSection tone="dark">
          <div className="wrap">
            <h2 className="title rise">Client projects</h2>
            <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {PROJECTS.map((p) => (
                <TiltCard key={p.id} className="border border-line bg-panel p-6">
                  <p className="text-sm text-accent">{p.category}</p>
                  <h3 className="mt-2 text-xl">{p.detailUrl ? <a href={p.detailUrl}>{p.title}</a> : p.title}</h3>
                  <p className="mt-3 text-soft">{p.shortDescription}</p>
                  <p className="mt-5 text-sm">{p.technologies.join(", ")}</p>
                </TiltCard>
              ))}
            </div>
          </div>
        </SolidSection>
      )}

      <SolidSection>
        <div className="wrap space-y-20">
          {SERVICES.map((s) => (
            <section key={s.slug} aria-labelledby={`uc-${s.slug}`} className="grid gap-x-12 gap-y-6 lg:grid-cols-[1fr_2fr]">
              <h2 id={`uc-${s.slug}`} className="max-w-[12ch] text-3xl">
                <Link href={`/services/${s.slug}`} className="hover:text-accent">{s.title}</Link>
              </h2>
              <ul>
                {s.useCases.map((u) => (
                  <li key={u.title} className="grid gap-x-8 gap-y-1 border-t border-line py-5 sm:grid-cols-2">
                    <h3 className="text-lg [font-stretch:104%]">{u.title}</h3>
                    <p className="text-soft">{u.scenario}</p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </SolidSection>
      <ClosingCta title="Is your situation different? Tell us about it." />
    </>
  );
}
