"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { MAIN_NAV_ITEMS } from "@/data/navigation";
import { SERVICES } from "@/data/services";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [servicesOpenPath, setServicesOpenPath] = useState<string | null>(null);
  const [mobileMenuPath, setMobileMenuPath] = useState<string | null>(null);
  const [mobileServicesExpanded, setMobileServicesExpanded] = useState(false);

  const servicesOpen = servicesOpenPath === pathname;
  const mobileMenuOpen = mobileMenuPath === pathname;

  const setServicesOpen = (value: boolean | ((prev: boolean) => boolean)) => {
    setServicesOpenPath((prev) => {
      const current = prev === pathname;
      const next = typeof value === "function" ? value(current) : value;
      return next ? pathname : null;
    });
  };

  const setMobileMenuOpen = (value: boolean | ((prev: boolean) => boolean)) => {
    setMobileMenuPath((prev) => {
      const current = prev === pathname;
      const next = typeof value === "function" ? value(current) : value;
      return next ? pathname : null;
    });
  };

  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close desktop dropdown on outside click or Escape
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setServicesOpenPath(null);
        setMobileMenuPath(null);
      }
    }

    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setServicesOpenPath(null);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const isActiveRoute = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#94A3B8]/15 bg-[#0B1220]/90 backdrop-blur-md">
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandLogo size="md" />

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {MAIN_NAV_ITEMS.map((item) => {
            const active = isActiveRoute(item.href);

            if (item.hasDropdown) {
              return (
                <div
                  key={item.href}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-haspopup="true"
                    aria-controls="desktop-services-menu"
                    onClick={() => setServicesOpen((prev) => !prev)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                      active
                        ? "bg-[#14243B] text-[#21C5E8]"
                        : "text-[#F4F7FB]/85 hover:bg-[#14243B]/70 hover:text-white"
                    )}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={cn(
                        "h-4 w-4 transition-transform duration-150",
                        servicesOpen && "rotate-180"
                      )}
                    />
                  </button>

                  {servicesOpen && (
                    <div
                      id="desktop-services-menu"
                      role="menu"
                      aria-label="Services menu"
                      className="absolute left-0 top-full w-[380px] pt-2"
                    >
                      <div className="rounded-xl border border-[#94A3B8]/20 bg-[#0F1B2E] p-3 shadow-2xl shadow-black/50">
                        <Link
                          href="/services"
                          role="menuitem"
                          onClick={() => setServicesOpen(false)}
                          className="mb-2 flex items-center justify-between rounded-lg border border-[#2878E5]/25 bg-[#14243B]/80 px-3.5 py-2.5 text-sm font-semibold text-[#F4F7FB] transition-colors hover:border-[#21C5E8]/50 hover:text-[#21C5E8]"
                        >
                          <span>All Technology Services</span>
                          <ArrowRight className="h-4 w-4 text-[#21C5E8]" aria-hidden="true" />
                        </Link>
                        <div className="space-y-1">
                          {SERVICES.map((service) => {
                            const serviceHref = `/services/${service.slug}`;
                            const serviceActive = pathname === serviceHref;
                            return (
                              <Link
                                key={service.slug}
                                href={serviceHref}
                                role="menuitem"
                                onClick={() => setServicesOpen(false)}
                                className={cn(
                                  "flex items-start gap-3 rounded-lg px-3 py-2.5 transition-colors",
                                  serviceActive
                                    ? "bg-[#2878E5]/20 text-[#21C5E8]"
                                    : "text-[#F4F7FB] hover:bg-[#14243B]"
                                )}
                              >
                                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#14243B] text-[#21C5E8] border border-[#2878E5]/30">
                                  <ServiceIcon
                                    name={service.icon}
                                    className="h-4 w-4"
                                  />
                                </span>
                                <span className="min-w-0">
                                  <span className="block text-sm font-medium leading-snug">
                                    {service.shortTitle}
                                  </span>
                                  <span className="mt-0.5 block line-clamp-1 text-xs text-[#94A3B8]">
                                    {service.tagline}
                                  </span>
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-[#14243B] text-[#21C5E8]"
                    : "text-[#F4F7FB]/85 hover:bg-[#14243B]/70 hover:text-white"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Primary Consultation CTA */}
        <div className="hidden items-center lg:flex">
          <Link
            href="/schedule-consultation"
            className="inline-flex items-center gap-2 rounded-lg bg-[#2878E5] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(40,120,229,0.35)] transition-all hover:bg-[#1E66CC] hover:shadow-[0_0_28px_rgba(33,197,232,0.4)] active:scale-[0.99]"
          >
            <span>Schedule a Consultation</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation-drawer"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#94A3B8]/25 bg-[#14243B]/70 text-[#F4F7FB] transition-colors hover:border-[#21C5E8]/60 lg:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-[#94A3B8]/15 bg-[#0B1220] px-4 pb-6 pt-4 lg:hidden max-h-[calc(100vh-74px)] overflow-y-auto"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {MAIN_NAV_ITEMS.map((item) => {
              const active = isActiveRoute(item.href);

              if (item.hasDropdown) {
                return (
                  <div key={item.href} className="rounded-lg">
                    <div className="flex items-center justify-between">
                      <Link
                        href="/services"
                        aria-current={pathname === "/services" ? "page" : undefined}
                        className={cn(
                          "flex-1 rounded-lg px-3 py-3 text-base font-medium",
                          active ? "text-[#21C5E8]" : "text-[#F4F7FB]"
                        )}
                      >
                        Services
                      </Link>
                      <button
                        type="button"
                        aria-label="Toggle services submenu"
                        aria-expanded={mobileServicesExpanded}
                        onClick={() =>
                          setMobileServicesExpanded((prev) => !prev)
                        }
                        className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#94A3B8] hover:bg-[#14243B] hover:text-white"
                      >
                        <ChevronDown
                          aria-hidden="true"
                          className={cn(
                            "h-5 w-5 transition-transform",
                            mobileServicesExpanded && "rotate-180"
                          )}
                        />
                      </button>
                    </div>
                    {mobileServicesExpanded && (
                      <div className="ml-3 mt-1 space-y-1 border-l border-[#2878E5]/30 pl-3">
                        {SERVICES.map((service) => (
                          <Link
                            key={service.slug}
                            href={`/services/${service.slug}`}
                            aria-current={
                              pathname === `/services/${service.slug}`
                                ? "page"
                                : undefined
                            }
                            className={cn(
                              "flex min-h-[44px] items-center gap-2.5 rounded-lg px-3 py-2 text-sm",
                              pathname === `/services/${service.slug}`
                                ? "bg-[#14243B] font-semibold text-[#21C5E8]"
                                : "text-[#94A3B8] hover:bg-[#14243B]/60 hover:text-[#F4F7FB]"
                            )}
                          >
                            <ServiceIcon name={service.icon} className="h-4 w-4 text-[#21C5E8]" />
                            <span>{service.shortTitle}</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex min-h-[44px] items-center rounded-lg px-3 py-3 text-base font-medium transition-colors",
                    active
                      ? "bg-[#14243B] text-[#21C5E8]"
                      : "text-[#F4F7FB] hover:bg-[#14243B]/60"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-5 border-t border-[#94A3B8]/15 pt-5">
            <Link
              href="/schedule-consultation"
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#2878E5] px-5 py-3 text-base font-semibold text-white shadow-lg shadow-[#2878E5]/25 hover:bg-[#1E66CC]"
            >
              <span>Schedule a Consultation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
