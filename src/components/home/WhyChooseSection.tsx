import {
  Target,
  SlidersHorizontal,
  Lightbulb,
  Layers,
} from "lucide-react";
import { WHY_CHOOSE_VALUES } from "@/data/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeInUp } from "@/components/ui/MotionPrimitives";

function ValueIcon({
  name,
}: {
  name: "Target" | "SlidersHorizontal" | "Lightbulb" | "Layers";
}) {
  const cls = "h-5 w-5 text-[#2878E5]";
  switch (name) {
    case "Target":
      return <Target className={cls} aria-hidden="true" />;
    case "SlidersHorizontal":
      return <SlidersHorizontal className={cls} aria-hidden="true" />;
    case "Lightbulb":
      return <Lightbulb className={cls} aria-hidden="true" />;
    case "Layers":
      return <Layers className={cls} aria-hidden="true" />;
  }
}

export function WhyChooseSection() {
  return (
    <section className="bg-[#F4F7FB] py-20 text-[#0B1220] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInUp>
          <SectionHeader
            eyebrow="Why Partner With Us"
            title="Technology Grounded in Business Outcomes."
            description="We approach every engagement with curiosity, practical thinking and a focus on outcomes—aligning the right technology with the right business objective."
            theme="light"
          />
        </FadeInUp>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_VALUES.map((item, idx) => (
            <FadeInUp key={item.id} delay={idx * 0.05}>
              <div className="h-full rounded-2xl border border-[#DBE4F0] bg-white p-7 shadow-sm transition-shadow hover:shadow-md">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#2878E5]/10">
                  <ValueIcon name={item.iconName} />
                </div>
                <h3 className="mt-5 font-heading text-lg font-bold text-[#0B1220]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#334155]">
                  {item.description}
                </p>
              </div>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  );
}
