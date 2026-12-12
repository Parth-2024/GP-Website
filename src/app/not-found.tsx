import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-[#0B1220] py-24 sm:py-32">
      <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-2xl px-4 text-center sm:px-6">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#2878E5]/40 bg-[#14243B] text-[#21C5E8]">
          <Compass className="h-8 w-8" aria-hidden="true" />
        </div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#21C5E8]">
          Error 404
        </p>
        <h1 className="mt-3 font-heading text-4xl font-bold text-[#F4F7FB] sm:text-5xl">
          Page Not Found
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#94A3B8] sm:text-lg">
          The page you requested could not be located or may have moved. Explore
          our services or return to the GP Tech homepage.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#2878E5] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E66CC]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/services"
            className="inline-flex min-h-[46px] items-center justify-center rounded-lg border border-[#94A3B8]/30 bg-[#14243B]/70 px-6 py-3 text-sm font-semibold text-[#F4F7FB] transition-colors hover:border-[#21C5E8]/60 hover:text-[#21C5E8]"
          >
            Explore Services
          </Link>
        </div>
      </div>
    </section>
  );
}
