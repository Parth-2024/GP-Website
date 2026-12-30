import type { ReactNode } from "react";
import type { FormationName } from "@/components/stage/store";
import { StageSection } from "@/components/ui/Section";

interface PageHeroProps {
  title: string;
  lead: string;
  formation: FormationName;
  children?: ReactNode;
}

export function PageHero({ title, lead, formation, children }: PageHeroProps) {
  return (
    <StageSection formation={formation} side="right" className="scrim flex min-h-[92svh] items-end md:items-center">
      <div className="wrap pt-28 pb-14">
        <div className="enter max-w-xl lg:max-w-2xl">
          <h1 className="max-w-[14ch] text-[clamp(2.3rem,4.6vw,4.2rem)] leading-[1.03]">{title}</h1>
          <p className="mt-6 max-w-[48ch] text-lg text-soft md:text-xl">{lead}</p>
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
      </div>
    </StageSection>
  );
}
