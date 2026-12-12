import { Suspense } from "react";
import type { Metadata } from "next";
import { CalendarCheck2, CheckCircle2, Clock, MailCheck } from "lucide-react";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { isValidServiceSlug } from "@/data/services";
import { ServiceSlug } from "@/types";
import { HeroEntrance } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = {
  title: "Schedule a Consultation",
  description:
    "Request a technology consultation with Global Podium Technologies (GP Tech). Select your service area, preferred date, and Asia/Kolkata time window.",
  alternates: {
    canonical: "/schedule-consultation",
  },
};

interface ScheduleConsultationPageProps {
  searchParams: Promise<{ service?: string }>;
}

async function ConsultationFormLoader({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const params = await searchParams;
  const serviceParam = params?.service;
  const initialService: ServiceSlug | undefined =
    serviceParam && isValidServiceSlug(serviceParam)
      ? serviceParam
      : undefined;

  return <ConsultationForm initialService={initialService} />;
}

export default function ScheduleConsultationPage({
  searchParams,
}: ScheduleConsultationPageProps) {
  return (
    <>
      <section className="relative overflow-hidden bg-[#0B1220] py-14 sm:py-20">
        <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-65" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <HeroEntrance>
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#21C5E8]">
                <CalendarCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Consultation Request</span>
              </p>
              <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight text-[#F4F7FB] sm:text-5xl">
                Schedule a Consultation With GP Tech
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-[#94A3B8]">
                Tell us about your project requirements and preferred time
                window. Our team will review your request and follow up by email
                to confirm the appointment.
              </p>
            </div>
          </HeroEntrance>
        </div>
      </section>

      <section className="bg-[#F4F7FB] py-14 text-[#0B1220] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Form Column */}
            <div className="lg:col-span-8">
              <Suspense
                fallback={
                  <div className="rounded-2xl border border-[#DBE4F0] bg-white p-10 text-sm text-[#475569]">
                    Loading consultation form...
                  </div>
                }
              >
                <ConsultationFormLoader searchParams={searchParams} />
              </Suspense>
            </div>

            {/* Process Expectations Sidebar */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-2xl border border-[#DBE4F0] bg-white p-7 shadow-sm">
                <h2 className="font-heading text-xl font-bold text-[#0B1220]">
                  What Happens Next
                </h2>
                <ul className="mt-5 space-y-4 text-sm text-[#334155]">
                  <li className="flex items-start gap-3">
                    <MailCheck
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#2878E5]"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="block text-[#0B1220]">
                        1. Instant Acknowledgement
                      </strong>
                      You receive an automated email confirming we received your
                      request.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#2878E5]"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="block text-[#0B1220]">
                        2. Requirement &amp; Window Review
                      </strong>
                      Our team reviews your goals against your preferred IST
                      date and time window.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#2878E5]"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="block text-[#0B1220]">
                        3. Appointment Confirmation
                      </strong>
                      We reach out directly by email to confirm your final
                      consultation slot.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-[#2878E5]/25 bg-[#0B1220] p-7 text-[#F4F7FB]">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#21C5E8]">
                  Timezone Note
                </p>
                <h3 className="mt-2 font-heading text-lg font-bold">
                  Asia/Kolkata (IST) Windows
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                  Available preferred consultation windows run from 10:00 AM to
                  06:00 PM IST. Selecting a preferred window helps us coordinate
                  quickly and does not create an automatic calendar lock.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
