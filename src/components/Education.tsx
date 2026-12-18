import { certifications, education } from "../content";
import { Section } from "./Section";

export function Education() {
  return (
    <Section id="education" title="Education & certifications">
      <ul className="space-y-4">
        {education.map((e) => (
          <li key={e.degree} className="grid gap-1 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
            <div className="text-sm text-stone-500 dark:text-stone-400">{e.dates}</div>
            <div>
              <div className="font-medium">{e.degree}</div>
              <div className="text-sm text-stone-600 dark:text-stone-400">{e.school}</div>
            </div>
          </li>
        ))}
        {certifications.map((c) => (
          <li key={c.name} className="grid gap-1 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
            <div className="text-sm text-stone-500 dark:text-stone-400">{c.dates}</div>
            <div className="font-medium">{c.name}</div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
