import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { FadeInUp } from "@/components/ui/MotionPrimitives";

export function ServicesSection() {
  return (
    <section className="relative bg-[#0B1220] py-20 sm:py-24">
      <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-45" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInUp>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Our Services"
              title="What We Do"
              description="A comprehensive suite of technology services to build, automate and scale your ideas, operations and business."
              theme="dark"
            />
            <Link
              href="/services"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-lg border border-[#94A3B8]/25 bg-[#14243B]/70 px-4 py-2.5 text-sm font-semibold text-[#F4F7FB] transition-colors hover:border-[#21C5E8]/60 hover:text-[#21C5E8] md:self-auto"
            >
              <span>View All Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </FadeInUp>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {SERVICES.map((service, index) => {
            const lgSpan = index < 3 ? "lg:col-span-2" : "lg:col-span-3";
            return (
              <FadeInUp
                key={service.slug}
                delay={index * 0.05}
                className={lgSpan}
              >
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-[#94A3B8]/18 bg-[#14243B]/75 p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[#21C5E8]/60 hover:bg-[#14243B] hover:shadow-[0_12px_36px_rgba(33,197,232,0.12)]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#2878E5]/40 bg-[#0B1220] text-[#21C5E8] transition-colors group-hover:border-[#21C5E8]/70 group-hover:bg-[#2878E5]/15">
                        <ServiceIcon name={service.icon} className="h-6 w-6" />
                      </div>
                      <span className="font-heading text-sm font-bold tracking-widest text-[#94A3B8]/70">
                        {service.verticalNumber}
                      </span>
                    </div>
                    <h3 className="mt-5 font-heading text-xl font-bold text-[#F4F7FB] transition-colors group-hover:text-[#21C5E8]">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-[#21C5E8]/90">
                      {service.tagline}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                      {service.shortDescription}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-[#21C5E8]">
                    <span>Explore Capabilities</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              </FadeInUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
