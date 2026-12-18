import { useEffect, useState } from "react";
import { person } from "../content";

const nav = [
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Skills", "#skills"],
  ["Education", "#education"],
  ["Contact", "#contact"],
] as const;

function useTheme() {
  const [dark, setDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem("theme");
      if (saved) return saved === "dark";
    } catch {
      /* storage unavailable */
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      /* ignore */
    }
  }, [dark]);
  return [dark, () => setDark((d) => !d)] as const;
}

export function Header() {
  const [dark, toggle] = useTheme();
  return (
    <header className="sticky top-0 z-10 border-b border-stone-200/70 bg-stone-50/85 backdrop-blur dark:border-stone-800 dark:bg-stone-950/85">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-3">
        <a href="#top" className="font-semibold tracking-tight">
          {person.name}
        </a>
        <nav aria-label="Sections" className="hidden gap-5 text-sm text-stone-600 sm:flex dark:text-stone-400">
          {nav.map(([label, href]) => (
            <a key={href} href={href} className="hover:text-stone-900 dark:hover:text-stone-100">
              {label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          onClick={toggle}
          aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
          className="rounded-md border border-stone-200 px-2 py-1 text-xs text-stone-600 hover:bg-white dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-900"
        >
          {dark ? "Light" : "Dark"}
        </button>
      </div>
    </header>
  );
}
