"use client";

import Link from "next/link";
import type { PointerEvent, ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

const MotionLink = motion.create(Link);
const spring = { stiffness: 260, damping: 20, mass: 0.6 };

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline";
  className?: string;
}

/** Leans toward a mouse pointer. Touch, keyboard and reduced-motion users get a plain link. */
export function ButtonLink({ href, children, variant = "solid", className }: ButtonLinkProps) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, spring);
  const springY = useSpring(y, spring);

  const move = (event: PointerEvent<HTMLAnchorElement>) => {
    if (reduced || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - box.left - box.width / 2) * 0.2);
    y.set((event.clientY - box.top - box.height / 2) * 0.25);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <MotionLink
      href={href}
      style={{ x: springX, y: springY }}
      onPointerMove={move}
      onPointerLeave={reset}
      className={cn(
        "cut inline-flex min-h-13 items-center justify-center px-7 py-3 text-center font-semibold transition-colors duration-150",
        variant === "solid"
          ? "bg-(--button) text-(--button-ink) hover:bg-brand hover:text-white"
          : "border border-ink/45 text-ink hover:border-ink hover:bg-ink/10",
        className,
      )}
    >
      {children}
    </MotionLink>
  );
}
