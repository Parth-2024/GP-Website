import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { HERO_CONTENT, SITE_CONFIG } from "@/data/site";
import { SERVICES } from "@/data/services";
import { HeroEntrance } from "@/components/ui/MotionPrimitives";
import { HeroNetworkVisual } from "@/components/ui/TechVisuals";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#0B1220] py-16 sm:py-24 lg:py-28">
      <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-75" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-[#2878E5]/15 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-[300px] w-[420px] rounded-full bg-[#21C5E8]/10 blur-[110px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <HeroEntrance>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#21C5E8]/30 bg-[#14243B]/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#21C5E8]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{HERO_CONTENT.eyebrow}</span>
              </div>
            </HeroEntrance>

            <HeroEntrance delay={0.08}>
              <h1 className="mt-6 font-heading text-4xl font-bold leading-[1.08] tracking-tight text-[#F4F7FB] sm:text-5xl lg:text-[3.5rem]">
                {HERO_CONTENT.headline}
              </h1>
            </HeroEntrance>

            <HeroEntrance delay={0.14}>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#21C5E8]">
                {SITE_CONFIG.pillarsLine}
              </p>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#94A3B8] sm:text-xl">
                {HERO_CONTENT.supportingText}
              </p>
              <p className="mt-3 text-sm font-medium text-[#F4F7FB]/85">
                {SITE_CONFIG.tagline}
              </p>
            </HeroEntrance>

            <HeroEntrance delay={0.2}>
              <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <Link
                  href={HERO_CONTENT.primaryCta.href}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#2878E5] px-6 py-3.5 text-base font-semibold text-white shadow-[0_0_28px_rgba(40,120,229,0.38)] transition-all hover:bg-[#1E66CC] hover:shadow-[0_0_32px_rgba(33,197,232,0.45)]"
                >
                  <span>{HERO_CONTENT.primaryCta.label}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href={HERO_CONTENT.secondaryCta.href}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#94A3B8]/30 bg-[#14243B]/70 px-6 py-3.5 text-base font-semibold text-[#F4F7FB] transition-colors hover:border-[#21C5E8]/70 hover:bg-[#14243B] hover:text-[#21C5E8]"
                >
                  <span>{HERO_CONTENT.secondaryCta.label}</span>
                </Link>
              </div>
            </HeroEntrance>

            <HeroEntrance delay={0.26}>
              <div className="mt-10 border-t border-[#94A3B8]/15 pt-6">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#94A3B8]">
                  Core Service Verticals
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {SERVICES.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="rounded-md border border-[#94A3B8]/20 bg-[#14243B]/50 px-3 py-1 text-xs font-medium text-[#F4F7FB]/90 transition-colors hover:border-[#21C5E8]/60 hover:text-[#21C5E8]"
                    >
                      {service.shortTitle}
                    </Link>
                  ))}
                </div>
              </div>
            </HeroEntrance>
          </div>

          <div className="lg:col-span-5">
            <HeroEntrance delay={0.18}>
              <HeroNetworkVisual />
            </HeroEntrance>
          </div>
        </div>
      </div>
    </section>
  );
}
