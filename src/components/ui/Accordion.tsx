"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FaqItem } from "@/types";
import { cn } from "@/lib/utils";

interface AccordionProps {
  items: FaqItem[];
  theme?: "light" | "dark";
}

export function Accordion({ items, theme = "light" }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const isDark = theme === "dark";

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const buttonId = `faq-btn-${item.id}`;
        const panelId = `faq-panel-${item.id}`;

        return (
          <div
            key={item.id}
            className={cn(
              "rounded-xl border transition-colors duration-200",
              isDark
                ? isOpen
                  ? "border-[#2878E5]/60 bg-[#14243B]"
                  : "border-[#94A3B8]/20 bg-[#14243B]/60 hover:border-[#2878E5]/40"
                : isOpen
                  ? "border-[#2878E5]/50 bg-white shadow-sm"
                  : "border-[#DBE4F0] bg-white hover:border-[#2878E5]/40"
            )}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className={cn(
                  "flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold sm:px-6 sm:py-5",
                  isDark ? "text-[#F4F7FB]" : "text-[#0B1220]"
                )}
              >
                <span>{item.question}</span>
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    "h-5 w-5 shrink-0 transition-transform duration-200",
                    isDark ? "text-[#21C5E8]" : "text-[#2878E5]",
                    isOpen && "rotate-180"
                  )}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className={cn(
                "px-5 pb-5 text-sm leading-relaxed sm:px-6 sm:text-base",
                isDark ? "text-[#94A3B8]" : "text-[#334155]"
              )}
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
