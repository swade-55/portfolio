import { person } from "../content";
import { Section } from "./Section";

export function Contact() {
  return (
    <Section id="contact" title="Contact">
      <p className="max-w-2xl text-[17px] leading-relaxed text-stone-700 dark:text-stone-300">
        I am looking for full-stack or frontend roles building React and TypeScript products on Python or
        .NET services, in Dallas–Fort Worth or remote. The quickest way to reach me is LinkedIn.
      </p>
      <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
        <li>
          <a href={person.links.linkedin} className="underline decoration-stone-300 underline-offset-4 hover:decoration-stone-900 dark:decoration-stone-600 dark:hover:decoration-stone-100">
            LinkedIn
          </a>
        </li>
        <li>
          <a href={person.links.github} className="underline decoration-stone-300 underline-offset-4 hover:decoration-stone-900 dark:decoration-stone-600 dark:hover:decoration-stone-100">
            GitHub
          </a>
        </li>
      </ul>
      <p className="mt-12 text-xs text-stone-500 dark:text-stone-500">
        Built with React, TypeScript, Tailwind and Vite. Deployed from GitHub Actions to GitHub Pages.
      </p>
    </Section>
  );
}
