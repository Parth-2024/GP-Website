import Link from "next/link";
import { Mail, MapPin, Phone, Clock, ExternalLink } from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { FOOTER_QUICK_LINKS } from "@/data/navigation";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";

export function Footer() {
  const { contact, socialLinks, copyrightNotice, supportingStatement } =
    SITE_CONFIG;

  return (
    <footer className="border-t border-[#94A3B8]/15 bg-[#070C16] text-[#94A3B8]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <BrandLogo size="md" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#94A3B8]">
              {supportingStatement}
            </p>
            <p className="mt-3 text-xs font-medium uppercase tracking-[0.12em] text-[#21C5E8]">
              {SITE_CONFIG.tagline}
            </p>
            <p className="mt-1 text-xs text-[#94A3B8]/80">
              {SITE_CONFIG.parentGroup}.
            </p>

            {/* Social Media Configuration / Placeholders */}
            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#F4F7FB]/80">
                Connect
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {socialLinks.map((social) =>
                  social.href ? (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#94A3B8]/20 bg-[#14243B]/60 px-3 py-1.5 text-xs font-medium text-[#F4F7FB] transition-colors hover:border-[#21C5E8]/60 hover:text-[#21C5E8]"
                    >
                      <span>{social.name}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ) : (
                    <span
                      key={social.name}
                      title={social.placeholderLabel}
                      className="inline-flex items-center rounded-md border border-dashed border-[#94A3B8]/25 bg-[#0B1220] px-3 py-1.5 text-xs text-[#94A3B8]/80"
                    >
                      {social.name} (Pending URL)
                    </span>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#F4F7FB]">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-[#21C5E8]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#F4F7FB]">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="transition-colors hover:text-[#21C5E8]"
                  >
                    {service.verticalNumber} {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Contact Details & Configuration */}
          <div className="lg:col-span-3">
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#F4F7FB]">
              Contact &amp; Inquiries
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#21C5E8]" aria-hidden="true" />
                <a
                  href={`mailto:${contact.email.value}`}
                  className="text-[#F4F7FB] transition-colors hover:text-[#21C5E8]"
                >
                  {contact.email.value}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#21C5E8]" aria-hidden="true" />
                <a
                  href={`tel:${contact.phone.value.replace(/\s+/g, "")}`}
                  className="text-[#F4F7FB] transition-colors hover:text-[#21C5E8]"
                >
                  {contact.phone.value}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#21C5E8]" aria-hidden="true" />
                <span className="text-xs leading-relaxed">
                  {contact.location.value ||
                    `Location: ${contact.location.placeholderLabel}`}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#21C5E8]" aria-hidden="true" />
                <span className="text-xs leading-relaxed">
                  {contact.businessHoursNote}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#94A3B8]/15 pt-8 text-xs sm:flex-row sm:items-center">
          <p>{copyrightNotice}</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-[#21C5E8]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/schedule-consultation"
              className="font-medium text-[#21C5E8] hover:underline"
            >
              Schedule a Consultation
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
