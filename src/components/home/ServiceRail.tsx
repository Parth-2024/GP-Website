"use client";

import { useStage } from "@/components/stage/store";
import { SERVICES } from "@/data/services";

/** Shows which of the five services is on the podium, and jumps between them. */
export function ServiceRail() {
  const formation = useStage((s) => s.cue.formation);
  return (
    <nav aria-label="Jump to a service" className="sticky top-1/2 z-10 hidden h-0 xl:block">
      <ol className="absolute right-6 -translate-y-1/2">
        {SERVICES.map((s) => {
          const active = s.formation === formation;
          return (
            <li key={s.slug}>
              <a href={`#${s.slug}`} aria-current={active ? "true" : undefined} aria-label={s.title} className="group flex h-11 items-center justify-end gap-3">
                <span aria-hidden="true" className="text-sm opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">{s.title}</span>
                <svg aria-hidden="true" viewBox="0 0 20 22" className={`transition-all duration-300 ${active ? "size-5 fill-accent" : "size-3.5 fill-ink/35 group-hover:fill-ink"}`}>
                  <path d="M10 0l9.5 5.5v11L10 22 .5 16.5v-11z" />
                </svg>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
