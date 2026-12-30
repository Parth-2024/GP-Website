"use client";

import { useEffect, useRef, useState } from "react";
import { useStage } from "@/components/stage/store";
import { ButtonLink } from "@/components/ui/Button";
import { StageSection } from "@/components/ui/Section";
import { HOMEPAGE_PROCESS_STEPS } from "@/data/process";
import { cn } from "@/lib/utils";

/** Morning arrives, and the staircase lights one step at a time as the visitor scrolls. */
export function ProcessScroller() {
  const section = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const { setFocus } = useStage.getState();
    const update = () => {
      // A last scroll event can arrive while the page is being replaced.
      if (!el.isConnected) return;
      const box = el.getBoundingClientRect();
      const progress = -box.top / Math.max(1, box.height - innerHeight);
      const step = Math.min(4, Math.max(0, Math.floor(progress * 5)));
      setActive(step);
      setFocus(box.top < innerHeight && box.bottom > 0 ? step : -1);
    };
    update();
    addEventListener("scroll", update, { passive: true });
    return () => {
      removeEventListener("scroll", update);
      setFocus(-1);
    };
  }, []);

  return (
    <StageSection formation="steps" tone="light" side="right" className="scrim">
      <div ref={section} className="md:min-h-[260svh]">
        <div className="flex min-h-svh items-end md:sticky md:top-0 md:items-center">
          <div className="wrap pt-[54svh] pb-14 md:pt-28 md:pb-12">
            <h2 className="title">From idea to impact.</h2>
            <ol className="mt-8 max-w-lg">
              {HOMEPAGE_PROCESS_STEPS.map((step, i) => (
                <li key={step.title} className={cn("border-t border-line py-3.5 transition-[padding] duration-500 md:pl-0", i === active && "md:pl-5")}>
                  <h3 className={cn("text-xl transition-colors duration-300", i === active ? "text-accent" : "text-ink")}>{step.title}</h3>
                  <p className="mt-1 text-soft">{step.description}</p>
                </li>
              ))}
            </ol>
            <ButtonLink href="/process" variant="outline" className="mt-6">See the full process</ButtonLink>
          </div>
        </div>
      </div>
    </StageSection>
  );
}
