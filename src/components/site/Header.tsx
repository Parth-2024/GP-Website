"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV } from "@/data/site";
import { SERVICES } from "@/data/services";
import { cn } from "@/lib/utils";
import { Brand } from "./Brand";
import { SoundToggle } from "./SoundToggle";

export function Header() {
  const pathname = usePathname();
  const [services, setServices] = useState(false);
  const [openedAt, setOpenedAt] = useState(pathname);
  const menu = useRef<HTMLDialogElement>(null);
  const servicesWrap = useRef<HTMLDivElement>(null);

  // Moving to another page closes the services panel.
  if (openedAt !== pathname) {
    setOpenedAt(pathname);
    setServices(false);
  }
  useEffect(() => menu.current?.close(), [pathname]);

  useEffect(() => {
    if (!services) return;
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setServices(false);
      servicesWrap.current?.querySelector("button")?.focus();
    };
    const outside = (e: PointerEvent) => {
      if (!servicesWrap.current?.contains(e.target as Node)) setServices(false);
    };
    addEventListener("keydown", key);
    addEventListener("pointerdown", outside);
    return () => {
      removeEventListener("keydown", key);
      removeEventListener("pointerdown", outside);
    };
  }, [services]);

  const current = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="site-header sticky top-0 z-40 h-0">
      <div className="wrap flex items-center justify-between gap-6 pt-4">
        <div className="glass cut px-3 py-2">
          <Brand />
        </div>

        <nav aria-label="Main" className="glass cut hidden items-center gap-1 p-2 lg:flex">
          {NAV.map((item) =>
            item.href === "/services" ? (
              <div key={item.href} ref={servicesWrap}>
                <button
                  type="button"
                  aria-expanded={services}
                  aria-controls="services-panel"
                  onClick={() => setServices((open) => !open)}
                  className={cn("cut-sm flex min-h-11 items-center gap-2 px-4 hover:bg-ink/10", (current(item.href) || services) && "bg-ink/12")}
                >
                  {item.label}
                  <svg className={cn("size-3 transition-transform", services && "rotate-180")} viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="m2 4 4 4 4-4" />
                  </svg>
                </button>
                {services && (
                  <div id="services-panel" className="cut absolute top-[4.9rem] mt-1 w-104 border border-line bg-panel p-2 shadow-2xl shadow-black/25">
                    {SERVICES.map((s) => (
                      <Link key={s.slug} href={`/services/${s.slug}`} className="cut-sm block px-4 py-2.5 hover:bg-ink/10">
                        <span className="font-semibold">{s.title}</span>
                        <span className="block text-sm text-soft">{s.tagline}</span>
                      </Link>
                    ))}
                    <Link href="/services" className="cut-sm mt-1 block border-t border-line px-4 pt-3.5 pb-2.5 text-accent hover:bg-ink/10">
                      Compare all five services
                    </Link>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                aria-current={current(item.href) ? "page" : undefined}
                className="cut-sm flex min-h-11 items-center px-4 hover:bg-ink/10 aria-[current=page]:bg-ink/12"
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          <SoundToggle className="hidden sm:grid" />
          <Link
            href="/schedule-consultation"
            className="cut hidden min-h-12 items-center bg-(--button) px-5 font-semibold text-(--button-ink) transition-colors hover:bg-brand hover:text-white sm:flex"
          >
            Schedule a consultation
          </Link>
          <button type="button" onClick={() => menu.current?.showModal()} className="glass cut min-h-12 px-5 font-semibold lg:hidden">
            Menu
          </button>
        </div>
      </div>

      <dialog ref={menu} data-tone="dark" className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-night text-ink backdrop:bg-night">
        <div className="wrap flex min-h-full flex-col pt-4 pb-10">
          <div className="flex items-center justify-between">
            <div className="px-3 py-2"><Brand /></div>
            <button type="button" onClick={() => menu.current?.close()} className="cut min-h-12 border border-line px-5 font-semibold">
              Close
            </button>
          </div>
          <nav aria-label="Main" className="mt-10 flex flex-1 flex-col">
            {NAV.map((item) => (
              <div key={item.href} className="border-b border-line">
                <Link href={item.href} aria-current={current(item.href) ? "page" : undefined} className="block py-4 text-3xl font-semibold aria-[current=page]:text-accent">
                  {item.label}
                </Link>
                {item.href === "/services" && (
                  <ul className="pb-4">
                    {SERVICES.map((s) => (
                      <li key={s.slug}>
                        <Link href={`/services/${s.slug}`} className="block py-2 text-soft">{s.title}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </nav>
          <Link href="/schedule-consultation" className="cut mt-8 flex min-h-14 items-center justify-center bg-(--button) font-semibold text-(--button-ink)">
            Schedule a consultation
          </Link>
        </div>
      </dialog>
    </header>
  );
}
