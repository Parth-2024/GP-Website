import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ClosingCta } from "@/components/site/ClosingCta";
import { PageHero } from "@/components/site/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Faq } from "@/components/ui/Faq";
import { SolidSection } from "@/components/ui/Section";
import { TiltCard } from "@/components/ui/TiltCard";
import { isValidServiceSlug, SERVICES, SERVICES_BY_SLUG } from "@/data/services";

export const dynamicParams = false;
export const generateStaticParams = () => SERVICES.map(({ slug }) => ({ slug }));

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!isValidServiceSlug(slug)) return {};
  const service = SERVICES_BY_SLUG[slug];
  return { title: service.title, description: service.shortDescription, alternates: { canonical: `/services/${slug}` } };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  if (!isValidServiceSlug(slug)) notFound();
  const service = SERVICES_BY_SLUG[slug];
  const others = SERVICES.filter((s) => s.slug !== slug);

  return (
    <>
      <PageHero formation={service.formation} title={service.title} lead={service.shortDescription}>
        <ButtonLink href={`/schedule-consultation?service=${slug}`}>{service.ctaLabel}</ButtonLink>
      </PageHero>

      <SolidSection>
        <div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.4fr]">
          <h2 className="title rise max-w-[14ch]">{service.tagline}</h2>
          <div>
            <p className="max-w-[60ch] text-lg md:text-xl">{service.introduction}</p>
            <dl className="mt-10">
              {service.problemsSolved.map((p) => (
                <div key={p.title} className="border-t border-line py-5">
                  <dt className="text-lg font-semibold">{p.title}</dt>
                  <dd className="mt-1 max-w-[60ch] text-soft">{p.description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </SolidSection>

      <SolidSection tone="dark">
        <div className="wrap">
          <h2 className="title rise">What we can take on</h2>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {service.solutionCategories.map((c) => (
              <li key={c.title} className="flex">
                <TiltCard className="flex w-full flex-col gap-3 border border-line bg-panel p-6">
                  <h3 className="text-lg">{c.title}</h3>
                  <p className="text-soft">{c.description}</p>
                </TiltCard>
              </li>
            ))}
          </ul>
        </div>
      </SolidSection>

      <SolidSection>
        <div className="wrap">
          <h2 className="title rise">Where it helps</h2>
          <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-3">
            {service.useCases.map((u) => (
              <div key={u.title} className="border-t-2 border-brand pt-5">
                <h3 className="text-xl">{u.title}</h3>
                <p className="mt-2 text-soft">{u.scenario}</p>
              </div>
            ))}
          </div>
          <div className="mt-24 grid gap-10 lg:grid-cols-[1fr_1.7fr]">
            <h2 className="title rise max-w-[10ch]">Good to know</h2>
            <Faq items={service.faqs} name={slug} />
          </div>
          <div className="mt-24">
            <h2 className="text-2xl">Works well with</h2>
            <ul className="mt-6 grid gap-x-10 sm:grid-cols-2">
              {others.map((s) => (
                <li key={s.slug} className="border-t border-line">
                  <Link href={`/services/${s.slug}`} className="block py-4 hover:text-accent">
                    <span className="text-lg font-semibold">{s.title}</span>
                    <span className="block text-soft">{s.tagline}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </SolidSection>

      <ClosingCta label={service.ctaLabel} service={slug} />
    </>
  );
}
