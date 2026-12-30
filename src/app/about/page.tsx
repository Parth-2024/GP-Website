import type { Metadata } from "next";
import { ClosingCta } from "@/components/site/ClosingCta";
import { PageHero } from "@/components/site/PageHero";
import { SolidSection, StageSection } from "@/components/ui/Section";
import { TiltCard } from "@/components/ui/TiltCard";
import { PILLARS, REASONS, SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: `${SITE.name} is a technology and digital solutions company, led by ${SITE.leader.name}, ${SITE.leader.role}. ${SITE.group}.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        formation="emblem"
        title="Technology with a purpose."
        lead="Global Podium Technologies is a technology and digital solutions company helping businesses, organisations and emerging ventures build, automate and scale through modern technology."
      />

      <SolidSection>
        <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.2fr]">
          <h2 className="title rise max-w-[13ch]">One partner across the whole system</h2>
          <div className="max-w-[60ch] space-y-5 text-lg">
            <p>We bring together software engineering, artificial intelligence, intelligent automation and cloud infrastructure to create solutions that simplify operations, improve efficiency and unlock new possibilities.</p>
            <p>We approach every engagement with curiosity, practical thinking and a focus on outcomes, aligning the right technology with the right business objective.</p>
          </div>
        </div>
        <div className="wrap mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p) => (
            <TiltCard key={p.title} className="flex min-h-48 flex-col justify-between gap-8 border border-line bg-panel p-6">
              <h3 className="text-2xl">{p.title}</h3>
              <p className="text-soft">{p.description}</p>
            </TiltCard>
          ))}
        </div>
      </SolidSection>

      <StageSection formation="field" className="flex min-h-svh items-center py-24" aria-labelledby="vision">
        <div className="wrap">
          <h2 id="vision" className="text-lg font-normal text-accent [font-stretch:100%]">Our vision</h2>
          <p className="mt-5 max-w-[24ch] text-[clamp(1.9rem,4.8vw,4.3rem)] leading-[1.1] font-semibold tracking-tight">
            Build technology that doesn’t just solve today’s problems, but creates tomorrow’s possibilities.
          </p>
        </div>
      </StageSection>

      <SolidSection>
        <div className="wrap grid gap-x-16 gap-y-14 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="title rise">{SITE.leader.name}</h2>
            <p className="mt-3 text-lg text-soft">{SITE.leader.role}</p>
            <p className="mt-6"><a className="underlined font-semibold" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
          </div>
          <div>
            <h2 className="text-2xl">Why partner with us</h2>
            <dl className="mt-6">
              {REASONS.map((r) => (
                <div key={r.title} className="grid gap-x-8 gap-y-1 border-t border-line py-5 sm:grid-cols-2">
                  <dt className="text-lg font-semibold">{r.title}</dt>
                  <dd className="text-soft">{r.description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </SolidSection>
      <ClosingCta />
    </>
  );
}
