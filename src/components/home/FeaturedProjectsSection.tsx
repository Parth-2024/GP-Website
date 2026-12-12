import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FolderKanban, Layers } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { SERVICES } from "@/data/services";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { FadeInUp } from "@/components/ui/MotionPrimitives";

export function FeaturedProjectsSection() {
  const hasProjects = PROJECTS.length > 0;

  return (
    <section className="bg-[#0E1728] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInUp>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Our Work"
              title="Turning Ideas Into Reality"
              description={
                hasProjects
                  ? "Selected technology engagements delivered across our core engineering disciplines."
                  : "Our portfolio showcase is structured by technology practice. Verified client case studies are published here only with client approval."
              }
              theme="dark"
            />
            <Link
              href="/portfolio"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-lg border border-[#94A3B8]/25 bg-[#14243B]/70 px-4 py-2.5 text-sm font-semibold text-[#F4F7FB] transition-colors hover:border-[#21C5E8]/60 hover:text-[#21C5E8] md:self-auto"
            >
              <span>Visit Portfolio</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </FadeInUp>

        {hasProjects ? (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.slice(0, 3).map((project) => (
              <div
                key={project.id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#94A3B8]/20 bg-[#14243B]/80"
              >
                {project.thumbnailUrl && (
                  <div className="relative aspect-[16/10] w-full bg-[#0B1220]">
                    <Image
                      src={project.thumbnailUrl}
                      alt={project.thumbnailAlt || project.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <span className="inline-block rounded-full border border-[#21C5E8]/30 bg-[#21C5E8]/10 px-2.5 py-0.5 text-xs font-medium text-[#21C5E8]">
                      {project.category}
                    </span>
                    <h3 className="mt-3 font-heading text-xl font-bold text-[#F4F7FB]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                      {project.shortDescription}
                    </p>
                  </div>
                  <div className="mt-5">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded bg-[#0B1220] px-2.5 py-1 text-xs text-[#94A3B8]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={project.detailUrl || "/portfolio"}
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#21C5E8] hover:underline"
                    >
                      <span>View Project</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Honest, well-structured portfolio state when zero verified projects are configured yet */
          <FadeInUp delay={0.08}>
            <div className="mt-12 rounded-2xl border border-[#94A3B8]/20 bg-[#14243B]/60 p-8 sm:p-10">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 rounded-md border border-[#2878E5]/40 bg-[#0B1220] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#21C5E8]">
                    <FolderKanban className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Portfolio Repository Ready</span>
                  </div>
                  <h3 className="mt-4 font-heading text-2xl font-bold text-[#F4F7FB]">
                    Project Showcase Under Curation
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                    GP Tech maintains strict confidentiality and never publishes
                    unverified or fabricated case studies. Verified project entries
                    will appear here across our five practice areas as client
                    approvals are finalized.
                  </p>
                </div>
                <div className="shrink-0">
                  <Link
                    href="/schedule-consultation"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#2878E5] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E66CC]"
                  >
                    <span>Request a Capability Walkthrough</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-3 border-t border-[#94A3B8]/15 pt-7 sm:grid-cols-2 lg:grid-cols-5">
                {SERVICES.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="group flex items-center gap-3 rounded-xl border border-[#94A3B8]/15 bg-[#0B1220]/80 p-3.5 transition-colors hover:border-[#21C5E8]/50"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#14243B] text-[#21C5E8]">
                      <ServiceIcon name={service.icon} className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-xs font-semibold text-[#F4F7FB] group-hover:text-[#21C5E8]">
                        {service.shortTitle}
                      </span>
                      <span className="mt-0.5 flex items-center gap-1 text-[11px] text-[#94A3B8]">
                        <Layers className="h-3 w-3" aria-hidden="true" />
                        <span>Explore Scope</span>
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </FadeInUp>
        )}
      </div>
    </section>
  );
}
