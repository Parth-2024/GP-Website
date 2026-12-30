import type { Metadata } from "next";
import { ClosingCta } from "@/components/site/ClosingCta";
import { PageHero } from "@/components/site/PageHero";
import { SolidSection } from "@/components/ui/Section";
import { DETAILED_PROCESS_STAGES } from "@/data/process";

export const metadata: Metadata = {
  title: "Process",
  description: "How Global Podium Technologies works, from idea to impact: Discover, Strategise, Build, Deploy and Evolve.",
  alternates: { canonical: "/process" },
};

export default function ProcessPage() {
  return (
    <>
      <PageHero
        formation="steps"
        title="From idea to impact, in five steps."
        lead="Each stage keeps technology decisions tied to your business objectives."
      />
      <SolidSection>
        <ol className="wrap">
          {DETAILED_PROCESS_STAGES.map((stage, i) => (
            <li key={stage.title} className="grid gap-x-12 gap-y-5 border-t border-line py-10 lg:grid-cols-[5rem_1fr_1.5fr] lg:py-14">
              <span aria-hidden="true" className="text-4xl leading-none font-light text-brand">{i + 1}</span>
              <div>
                <h2 className="text-3xl md:text-4xl">{stage.title}</h2>
                <p className="mt-3 max-w-[34ch] text-lg text-accent">{stage.shortDescription}</p>
              </div>
              <div>
                <p className="max-w-[60ch] text-soft">{stage.detailedDescription}</p>
                <h3 className="mt-6 text-base">What you get</h3>
                <ul className="mt-2 space-y-1.5">
                  {stage.keyOutputs.map((o) => (
                    <li key={o} className="flex gap-3">
                      <svg viewBox="0 0 20 22" className="mt-2 size-2.5 shrink-0 fill-brand" aria-hidden="true"><path d="M10 0l9.5 5.5v11L10 22 .5 16.5v-11z" /></svg>
                      {o}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </SolidSection>
      <ClosingCta title="Start with step one." />
    </>
  );
}
