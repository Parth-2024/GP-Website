import type { ComponentProps } from "react";
import type { FormationName, Side, Tone } from "@/components/stage/store";
import { cn } from "@/lib/utils";

interface StageSectionProps extends ComponentProps<"section"> {
  formation: FormationName;
  tone?: Tone;
  side?: Side;
}

/**
 * A see-through section. While it is in view, the scene behind takes this shape.
 * Its tone is only announced (data-cue): colours come from the page, which fades as a whole.
 */
export function StageSection({ formation, tone = "dark", side = "right", className, ...rest }: StageSectionProps) {
  return <section data-stage={formation} data-cue={tone} data-side={side} className={cn("z-1", className)} {...rest} />;
}

/** An opaque section, for reading. The scene rests behind it. */
export function SolidSection({ tone = "light", className, ...rest }: ComponentProps<"section"> & { tone?: Tone }) {
  return <section data-stage="solid" data-tone={tone} className={cn("z-1 py-20 md:py-28", className)} {...rest} />;
}
