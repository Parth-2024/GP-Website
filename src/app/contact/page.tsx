import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CalendarClock,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  UserCheck,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { HeroEntrance, FadeInUp } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Connect with Global Podium Technologies (GP Tech). Reach Karan Maloo (Founder & CEO) at karan.m@globalpodiumllp.in or +91 70147 53889, or request a consultation online.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  const { contact, socialLinks, leadership, parentGroup } = SITE_CONFIG;

  return (
    <>
      <section className="relative overflow-hidden bg-[#0B1220] py-16 sm:py-24">
        <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-65" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <HeroEntrance>
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#21C5E8]">
                <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ready to Start a Conversation?</span>
              </p>
              <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight text-[#F4F7FB] sm:text-5xl">
                Let&apos;s Build What Moves Tomorrow.
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-[#94A3B8]">
                Share your requirements, and let&apos;s explore the right way to
                build it. Request a consultation online or connect directly
                using the details below.
              </p>
            </div>
          </HeroEntrance>
        </div>
      </section>

      <section className="bg-[#F4F7FB] py-16 text-[#0B1220] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Primary Consultation Card */}
            <div className="lg:col-span-7">
              <FadeInUp>
                <div className="h-full rounded-2xl border border-[#2878E5]/25 bg-[#0B1220] p-8 text-[#F4F7FB] shadow-xl sm:p-10">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#21C5E8]/30 bg-[#14243B] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#21C5E8]">
                    <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Consultation Request</span>
                  </div>
                  <h2 className="mt-5 font-heading text-3xl font-bold">
                    Schedule a Consultation Request
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#94A3B8]">
                    Our consultation form captures your service vertical,
                    preferred appointment date and time window (Asia/Kolkata),
                    and project requirements so we can prepare a focused
                    conversation.
                  </p>
                  <ul className="mt-6 space-y-2.5 text-sm text-[#F4F7FB]/90">
                    <li>• Choose from all 5 GP Tech service verticals</li>
                    <li>• Select a preferred IST consultation window</li>
                    <li>• Receive immediate acknowledgement by email</li>
                    <li>• Our team reviews and confirms your appointment</li>
                  </ul>
                  <div className="mt-8">
                    <Link
                      href="/schedule-consultation"
                      className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#2878E5] px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[#1E66CC]"
                    >
                      <span>Open Consultation Form</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </FadeInUp>
            </div>

            {/* Verified Contact Details */}
            <div className="lg:col-span-5">
              <FadeInUp delay={0.08}>
                <div className="h-full rounded-2xl border border-[#DBE4F0] bg-white p-8 shadow-sm">
                  <h2 className="font-heading text-2xl font-bold text-[#0B1220]">
                    Direct Contact Details
                  </h2>
                  <p className="mt-1.5 text-xs font-medium uppercase tracking-wider text-[#2878E5]">
                    {parentGroup}
                  </p>

                  <div className="mt-6 space-y-4">
                    <div className="flex items-start gap-3.5 rounded-xl border border-[#E2E8F0] bg-[#F4F7FB] p-4">
                      <UserCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#2878E5]" aria-hidden="true" />
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                          Point of Contact
                        </p>
                        <p className="mt-0.5 text-sm font-bold text-[#0B1220]">
                          {leadership.name}
                        </p>
                        <p className="text-xs text-[#475569]">
                          {leadership.role}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 rounded-xl border border-[#E2E8F0] bg-[#F4F7FB] p-4">
                      <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#2878E5]" aria-hidden="true" />
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                          Email
                        </p>
                        <a
                          href={`mailto:${contact.email.value}`}
                          className="mt-0.5 block text-sm font-semibold text-[#2878E5] hover:underline"
                        >
                          {contact.email.value}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 rounded-xl border border-[#E2E8F0] bg-[#F4F7FB] p-4">
                      <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#2878E5]" aria-hidden="true" />
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                          Phone
                        </p>
                        <a
                          href={`tel:${contact.phone.value.replace(/\s+/g, "")}`}
                          className="mt-0.5 block text-sm font-semibold text-[#0B1220] hover:text-[#2878E5]"
                        >
                          {contact.phone.value}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 rounded-xl border border-[#E2E8F0] bg-[#F4F7FB] p-4">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#2878E5]" aria-hidden="true" />
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                          Office Location
                        </p>
                        <p className="mt-0.5 text-sm text-[#334155]">
                          {contact.location.value ||
                            contact.location.placeholderLabel}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 rounded-xl border border-[#E2E8F0] bg-[#F4F7FB] p-4">
                      <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#2878E5]" aria-hidden="true" />
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                          Consultation Timezone
                        </p>
                        <p className="mt-0.5 text-sm text-[#334155]">
                          {contact.consultationTimezone} — {contact.businessHoursNote}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-[#E2E8F0] pt-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                      Official Social Profiles
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {socialLinks.map((social) =>
                        social.href ? (
                          <a
                            key={social.name}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-md border border-[#DBE4F0] bg-[#F4F7FB] px-3 py-1.5 text-xs font-semibold text-[#2878E5] hover:border-[#2878E5]"
                          >
                            {social.name}
                          </a>
                        ) : (
                          <span
                            key={social.name}
                            className="rounded-md border border-dashed border-[#CBD5E1] px-3 py-1.5 text-xs text-[#64748B]"
                          >
                            {social.name}: Pending
                          </span>
                        )
                      )}
                    </div>
                  </div>
                </div>
              </FadeInUp>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
