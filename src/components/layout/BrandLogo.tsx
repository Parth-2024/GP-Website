import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/data/site";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  showSubtitle?: boolean;
  className?: string;
  asLink?: boolean;
}

/**
 * Centralized brand logo component.
 * Uses the supplied GP Tech emblem image from public/logo/gp-tech-logo.jpeg
 * inside a cohesive dark badge so its black ground blends naturally into the UI.
 * Replacing the logo later only requires updating SITE_CONFIG.logo or this file.
 */
export function BrandLogo({
  size = "md",
  showSubtitle = true,
  className,
  asLink = true,
}: BrandLogoProps) {
  const dimension =
    size === "sm" ? 36 : size === "lg" ? 48 : 42;

  const content = (
    <span className={cn("inline-flex items-center gap-3 group", className)}>
      <span
        className={cn(
          "relative flex shrink-0 items-center justify-center overflow-hidden rounded-lg bg-black border border-[#2878E5]/35 shadow-[0_0_18px_rgba(33,197,232,0.14)] transition-colors duration-200 group-hover:border-[#21C5E8]/70",
          size === "sm" && "h-9 w-9",
          size === "md" && "h-[42px] w-[42px]",
          size === "lg" && "h-12 w-12"
        )}
      >
        <Image
          src={SITE_CONFIG.logo.src}
          alt={SITE_CONFIG.logo.alt}
          width={dimension}
          height={dimension}
          className="h-full w-full object-contain p-0.5"
          priority={size === "md"}
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-heading font-bold tracking-tight text-[#F4F7FB]",
            size === "sm" ? "text-base" : size === "lg" ? "text-xl" : "text-lg"
          )}
        >
          GP <span className="text-[#21C5E8]">TECH</span>
        </span>
        {showSubtitle && (
          <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#94A3B8]">
            Global Podium Technologies
          </span>
        )}
      </span>
    </span>
  );

  if (!asLink) {
    return content;
  }

  return (
    <Link
      href="/"
      aria-label="GP Tech — Global Podium Technologies Home"
      className="inline-flex items-center rounded-lg focus-visible:outline-[#21C5E8]"
    >
      {content}
    </Link>
  );
}
