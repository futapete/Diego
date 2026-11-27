"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

const links = [
  { href: "#top", label: "home", id: "top" },
  { href: "#projects", label: "projects", id: "projects" },
  { href: "#stack", label: "stack", id: "stack" },
  { href: "#certifications", label: "cert.", id: "certifications" },
  { href: "#contact", label: "contact", id: "contact" },
];

export function Navigation() {
  const [activeSection, setActiveSection] = useState("top");
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((section) => observer.observe(section));
    return () => sections.forEach((section) => observer.unobserve(section));
  }, []);

  function toggleTheme() {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
    setDark(next);
  }

  return (
    <nav className="fixed top-0 right-0 left-0 z-50 border-b border-zinc-200/80 bg-background/90 backdrop-blur-md dark:border-zinc-800/80">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-5">
        <a href="#top" className="shrink-0 text-sm font-semibold tracking-tight">
          Diego Leo Yodico
        </a>
        <div className="flex items-center gap-1 overflow-x-auto text-[13px] whitespace-nowrap text-zinc-500 sm:gap-5 dark:text-zinc-400">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`inline-flex items-center gap-0.5 transition-colors hover:text-foreground ${
                activeSection === link.id ? "text-foreground underline underline-offset-4" : ""
              }`}
            >
              {link.label}
              <span aria-hidden="true">↗</span>
            </a>
          ))}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            className="ml-2 inline-flex size-8 items-center justify-center rounded-full text-foreground hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            {dark ? <Moon className="size-4" /> : <Sun className="size-4" />}
          </button>
        </div>
      </div>
    </nav>
  );
}
