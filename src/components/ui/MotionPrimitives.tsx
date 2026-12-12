"use client";

import { ReactNode } from "react";
import { MotionConfig, motion, useReducedMotion } from "framer-motion";

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

interface FadeInUpProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Subtle viewport reveal that keeps initial content visible if reduced motion
 * is enabled and triggers cleanly on scroll without layout shifts.
 */
export function FadeInUp({ children, delay = 0, className }: FadeInUpProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface HeroEntranceProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function HeroEntrance({
  children,
  delay = 0,
  className,
}: HeroEntranceProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
