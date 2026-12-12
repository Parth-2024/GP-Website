import { HOMEPAGE_FAQS } from "@/data/faqs";
import { Accordion } from "@/components/ui/Accordion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeInUp } from "@/components/ui/MotionPrimitives";

export function HomeFaqSection() {
  return (
    <section className="bg-[#0B1220] py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <FadeInUp>
          <SectionHeader
            eyebrow="FAQ"
            title="Common Questions"
            description="Straightforward answers on our services, custom engagements, and how consultation requests work."
            align="center"
            theme="dark"
          />
        </FadeInUp>

        <FadeInUp delay={0.08} className="mt-12">
          <Accordion items={HOMEPAGE_FAQS} theme="dark" />
        </FadeInUp>
      </div>
    </section>
  );
}
