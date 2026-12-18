import { experience } from "../content";
import { Section, Tags } from "./Section";

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="space-y-10">
        {experience.map((r) => (
          <li key={r.company + r.dates} className="grid gap-3 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
            <div className="text-sm text-stone-500 dark:text-stone-400">
              <div>{r.dates}</div>
              <div>{r.location}</div>
            </div>
            <div>
              <h3 className="text-lg font-semibold leading-snug">
                {r.title} <span className="font-normal text-stone-500 dark:text-stone-400">· {r.company}</span>
              </h3>
              <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">{r.blurb}</p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-stone-800 marker:text-stone-400 dark:text-stone-200">
                {r.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <div className="mt-3">
                <Tags items={r.tech} />
              </div>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
