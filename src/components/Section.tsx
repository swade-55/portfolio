import type { ReactNode } from "react";

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20 py-12 sm:py-16">
      <h2
        id={`${id}-title`}
        className="mb-8 text-xs font-semibold uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
      {items.map((t) => (
        <li
          key={t}
          className="rounded-md border border-stone-200 bg-white px-2 py-0.5 text-xs text-stone-700 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}
