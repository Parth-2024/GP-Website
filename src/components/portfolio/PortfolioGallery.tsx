"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FolderKanban } from "lucide-react";
import { PROJECT_CATEGORIES, PROJECTS } from "@/data/projects";
import { SERVICES } from "@/data/services";
import { ProjectCategory } from "@/types";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { cn } from "@/lib/utils";

export function PortfolioGallery() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProjectCategory
  >("All");

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <div>
      {/* Category Filter Bar */}
      <div
        role="group"
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-2.5"
      >
        {PROJECT_CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedCategory(category)}
              className={cn(
                "min-h-[42px] rounded-lg border px-4 py-2 text-sm font-medium transition-colors",
                active
                  ? "border-[#2878E5] bg-[#2878E5] text-white"
                  : "border-[#DBE4F0] bg-white text-[#334155] hover:border-[#2878E5]/50 hover:text-[#0B1220]"
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Project Grid or Honest Empty State */}
      {filteredProjects.length > 0 ? (
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#DBE4F0] bg-white shadow-sm transition-shadow hover:shadow-md"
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
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-block rounded-full bg-[#2878E5]/10 px-3 py-1 text-xs font-semibold text-[#2878E5]">
                      {project.category}
                    </span>
                    {project.isDemonstration && (
                      <span className="rounded border border-[#94A3B8]/40 px-2 py-0.5 text-[11px] font-medium text-[#475569]">
                        Demonstration
                      </span>
                    )}
                  </div>
                  <h2 className="mt-3 font-heading text-xl font-bold text-[#0B1220]">
                    {project.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                    {project.shortDescription}
                  </p>
                </div>

                <div className="mt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-[#F4F7FB] px-2.5 py-1 text-xs font-medium text-[#334155]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  {project.detailUrl && (
                    <Link
                      href={project.detailUrl}
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2878E5] hover:underline"
                    >
                      <span>View Project Details</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-2xl border border-[#DBE4F0] bg-white p-8 shadow-sm sm:p-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-md bg-[#2878E5]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#2878E5]">
              <FolderKanban className="h-4 w-4" aria-hidden="true" />
              <span>
                {selectedCategory === "All"
                  ? "Portfolio Awaiting Verified Entries"
                  : `No Published Entries in ${selectedCategory}`}
              </span>
            </div>
            <h2 className="mt-4 font-heading text-2xl font-bold text-[#0B1220]">
              Verified Project Case Studies Coming Soon
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#334155]">
              To respect client confidentiality and avoid fabricated examples, GP
              Tech only publishes real projects after formal client approval. Our
              portfolio data schema is ready in{" "}
              <code className="rounded bg-[#F4F7FB] px-1.5 py-0.5 text-xs text-[#0B1220]">
                src/data/projects.ts
              </code>{" "}
              for instant additions across all five categories.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/schedule-consultation"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2878E5] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E66CC]"
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                className="inline-flex min-h-[44px] items-center rounded-lg border border-[#DBE4F0] px-5 py-2.5 text-sm font-semibold text-[#0B1220] transition-colors hover:border-[#2878E5]"
              >
                Explore Service Capabilities
              </Link>
            </div>
          </div>

          <div className="mt-8 border-t border-[#DBE4F0] pt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
              Explore Solutions by Practice Area
            </p>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {SERVICES.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group rounded-xl border border-[#DBE4F0] bg-[#F4F7FB] p-4 transition-colors hover:border-[#2878E5]/60 hover:bg-white"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0B1220] text-[#21C5E8]">
                    <ServiceIcon name={service.icon} className="h-4 w-4" />
                  </span>
                  <h3 className="mt-3 font-heading text-sm font-bold text-[#0B1220] group-hover:text-[#2878E5]">
                    {service.shortTitle}
                  </h3>
                  <p className="mt-1 text-xs text-[#475569] line-clamp-2">
                    {service.tagline}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
