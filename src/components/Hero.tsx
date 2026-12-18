import { person } from "../content";

export function Hero() {
  return (
    <section id="top" className="pt-14 pb-6 sm:pt-20">
      <div className="flex items-start justify-between gap-6">
        <div>
          <p className="text-sm text-stone-500 dark:text-stone-400">
            {person.location} · {person.availability}
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">{person.name}</h1>
          <p className="mt-1 text-xl text-stone-600 dark:text-stone-300">{person.title}</p>
        </div>
        {person.photo ? (
          <img
            src={`${import.meta.env.BASE_URL}${person.photo.src}`}
            alt={person.photo.alt}
            width={112}
            height={112}
            className="h-20 w-20 shrink-0 rounded-full object-cover ring-1 ring-stone-200 sm:h-28 sm:w-28 dark:ring-stone-700"
          />
        ) : null}
      </div>
      <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-stone-700 dark:text-stone-300">{person.summary}</p>
      <div className="mt-6 flex flex-wrap gap-3 text-sm">
        <a
          href={person.links.github}
          className="rounded-md bg-stone-900 px-3.5 py-2 font-medium text-stone-50 hover:bg-stone-700 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-white"
        >
          GitHub
        </a>
        <a
          href={person.links.linkedin}
          className="rounded-md border border-stone-300 px-3.5 py-2 font-medium hover:bg-white dark:border-stone-700 dark:hover:bg-stone-900"
        >
          LinkedIn
        </a>
        <a
          href="#contact"
          className="rounded-md border border-stone-300 px-3.5 py-2 font-medium hover:bg-white dark:border-stone-700 dark:hover:bg-stone-900"
        >
          Contact
        </a>
      </div>
    </section>
  );
}
