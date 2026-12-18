import { projects } from "../content";
import { Section, Tags } from "./Section";

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <ul className="grid gap-4 sm:grid-cols-2">
        {projects.map((p) => (
          <li
            key={p.name}
            className="flex flex-col rounded-lg border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900"
          >
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="text-base font-semibold">
                {p.url ? (
                  <a href={p.url} className="underline decoration-stone-300 underline-offset-4 hover:decoration-stone-900 dark:decoration-stone-600 dark:hover:decoration-stone-100">
                    {p.name}
                  </a>
                ) : (
                  p.name
                )}
              </h3>
              <span className="shrink-0 text-xs text-stone-500 dark:text-stone-400">
                {p.dates}
                {p.private ? (p.dates ? " · " : "") + "private repo" : ""}
              </span>
            </div>
            <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">{p.summary}</p>
            <ul className="mt-3 flex-1 list-disc space-y-1 pl-5 text-sm leading-relaxed text-stone-800 marker:text-stone-400 dark:text-stone-200">
              {p.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
            {p.images?.length ? (
              <ul className="mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1" aria-label={`${p.name} screenshots`}>
                {p.images.map((img) => (
                  <li key={img.src} className="shrink-0 snap-start">
                    <img
                      src={`${import.meta.env.BASE_URL}${img.src}`}
                      alt={img.alt}
                      loading="lazy"
                      className="h-64 w-auto rounded-md border border-stone-200 dark:border-stone-700"
                    />
                  </li>
                ))}
              </ul>
            ) : null}
            <div className="mt-4">
              <Tags items={p.tech} />
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
