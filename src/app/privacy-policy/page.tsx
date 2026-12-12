import type { Metadata } from "next";
import Link from "next/link";
import { Shield } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Global Podium Technologies (GP Tech) handles and protects information submitted through our consultation request form.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="bg-[#0B1220] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#21C5E8]">
            <Shield className="h-4 w-4" aria-hidden="true" />
            <span>Data &amp; Privacy</span>
          </div>
          <h1 className="mt-3 font-heading text-3xl font-bold text-[#F4F7FB] sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-base text-[#94A3B8]">
            How Global Podium Technologies (GP Tech) handles information
            submitted through this website.
          </p>
        </div>
      </section>

      <section className="bg-[#F4F7FB] py-14 text-[#0B1220] sm:py-20">
        <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#DBE4F0] bg-white p-7 shadow-sm sm:p-9 space-y-6 text-sm leading-relaxed text-[#334155] sm:text-base">
            <div>
              <h2 className="font-heading text-xl font-bold text-[#0B1220]">
                1. Information We Collect
              </h2>
              <p className="mt-2">
                When you submit a consultation request on our website, we
                collect the details you explicitly provide in the form: your
                full name, email address, selected service area, preferred
                appointment date and time window (Asia/Kolkata), project
                requirements, and optional company name or phone number.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-[#0B1220]">
                2. How We Use Submitted Information
              </h2>
              <p className="mt-2">
                Your consultation request details are used solely to review your
                inquiry, send an automated acknowledgement email confirming
                receipt, and follow up with you regarding your requested
                consultation. We do not sell, rent, or distribute your contact
                information to third-party marketers.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-[#0B1220]">
                3. Email Delivery &amp; Security Measures
              </h2>
              <p className="mt-2">
                Form submissions are validated on the server, protected against
                automated abuse with rate limiting and spam checks, sanitized
                prior to email rendering, and transmitted over HTTPS to our
                configured email delivery provider so our team can respond to
                your request.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-[#0B1220]">
                4. Updates &amp; Inquiries
              </h2>
              <p className="mt-2">
                If you would like to update or remove information submitted in a
                prior consultation request, please reach out via the contact
                channels listed on our{" "}
                <Link
                  href="/contact"
                  className="font-semibold text-[#2878E5] hover:underline"
                >
                  Contact page
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
