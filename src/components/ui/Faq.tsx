import type { FaqItem } from "@/types";

/** Native disclosure widgets: they work, and can be searched, without JavaScript. */
export function Faq({ items, name }: { items: FaqItem[]; name: string }) {
  return (
    <div className="border-t border-line">
      {items.map((item) => (
        <details key={item.id} name={name} className="faq border-b border-line">
          <summary className="flex items-center justify-between gap-6 py-5 text-lg font-semibold">
            {item.question}
            <svg className="mark size-4 shrink-0 text-accent" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M8 1v14M1 8h14" />
            </svg>
          </summary>
          <p className="max-w-[68ch] pb-6 text-soft">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
