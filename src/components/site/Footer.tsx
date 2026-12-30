import Link from "next/link";
import { NAV, SITE } from "@/data/site";
import { SERVICES } from "@/data/services";

export function Footer() {
  return (
    <footer data-stage="solid" data-tone="dark" className="z-1">
      <div className="wrap pt-16 pb-10 md:pt-24">
        <p className="text-[clamp(2rem,6.2vw,5.4rem)] leading-none font-semibold tracking-tight [font-stretch:122%]">{SITE.tagline}</p>
        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <p>{SITE.name}</p>
            <p className="text-soft">{SITE.group}</p>
            <p className="mt-5"><a className="underlined" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
            <p className="mt-2"><a className="underlined" href={`tel:${SITE.phone.replace(/\s/g, "")}`}>{SITE.phone}</a></p>
            {SITE.address && <p className="mt-4 max-w-xs text-soft">{SITE.address}</p>}
          </div>
          <nav aria-label="Services">
            <ul className="space-y-2.5">
              {SERVICES.map((s) => (
                <li key={s.slug}><Link className="hover:text-accent" href={`/services/${s.slug}`}>{s.title}</Link></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Company">
            <ul className="space-y-2.5">
              {NAV.filter((n) => n.href !== "/services").map((n) => (
                <li key={n.href}><Link className="hover:text-accent" href={n.href}>{n.label}</Link></li>
              ))}
              <li><Link className="hover:text-accent" href="/schedule-consultation">Schedule a consultation</Link></li>
              {SITE.social.map((s) => (
                <li key={s.name}><a className="hover:text-accent" href={s.href} target="_blank" rel="noopener noreferrer">{s.name}</a></li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-16 flex flex-wrap justify-between gap-4 border-t border-line pt-6 text-sm text-soft">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <Link className="hover:text-accent" href="/privacy-policy">Privacy policy</Link>
        </div>
      </div>
    </footer>
  );
}
