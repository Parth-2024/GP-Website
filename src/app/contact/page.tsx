import type { Metadata } from "next";
import { PageHero } from "@/components/site/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { SolidSection } from "@/components/ui/Section";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${SITE.name}: email ${SITE.email}, call ${SITE.phone}, or request a consultation online.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const rows = [
    { label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
    { label: "Phone", value: SITE.phone, href: `tel:${SITE.phone.replace(/\s/g, "")}` },
    { label: "Speak to", value: `${SITE.leader.name}, ${SITE.leader.role}` },
    { label: "Consultation hours", value: "10:00 AM to 6:00 PM IST, by appointment" },
    ...(SITE.address ? [{ label: "Office", value: SITE.address }] : []),
  ];
  return (
    <>
      <PageHero
        formation="web"
        title="Let’s turn your vision into something real."
        lead="Have an idea? Need a technology partner? Looking to automate, innovate or scale?"
      >
        <ButtonLink href="/schedule-consultation">Schedule a consultation</ButtonLink>
        <ButtonLink href={`mailto:${SITE.email}`} variant="outline">Email us</ButtonLink>
      </PageHero>
      <SolidSection>
        <div className="wrap">
          <h2 className="sr-only">Contact details</h2>
          <dl>
            {rows.map((row) => (
              <div key={row.label} className="grid gap-x-12 gap-y-1 border-t border-line py-7 md:grid-cols-[1fr_2.4fr]">
                <dt className="text-soft">{row.label}</dt>
                <dd className="text-[clamp(1.2rem,2.6vw,2rem)] leading-snug font-semibold break-words">
                  {row.href ? <a className="underlined" href={row.href}>{row.value}</a> : row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </SolidSection>
    </>
  );
}
