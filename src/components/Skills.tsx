import { skills } from "../content";
import { Section, Tags } from "./Section";

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl className="space-y-5">
        {skills.map((s) => (
          <div key={s.group} className="grid gap-2 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
            <dt className="text-sm font-medium text-stone-600 dark:text-stone-400">{s.group}</dt>
            <dd>
              <Tags items={s.items} />
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
