"use client";

import { useEffect, useState } from "react";
import { Workflow } from "lucide-react";
import { projects } from "./data/projects";
import { certifications } from "./data/certifications";
import { Navigation } from "./components/Navigation";
import { Portrait } from "./components/OwlIllustration";
import { Certifications } from "./components/Certifications";
import { ProjectDeck } from "./components/ProjectDeck";

const techStack = [
  { name: "React", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "Vue.js", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg" },
  { name: "Tailwind", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "JavaScript", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "Laravel", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg" },
  { name: "Node.js", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "Express", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg", invert: true },
  { name: "Electron", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/electron/electron-original.svg" },
  { name: "MySQL", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
  { name: "SQLite", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg" },
  { name: "Git", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
  { name: "REST APIs", icon: <Workflow className="h-7 w-7" aria-hidden="true" /> },
];

const stats = [
  { value: String(projects.length), label: "Projects", note: "Shipped", href: "#projects" },
  { value: String(certifications.length), label: "Credentials", note: "Earned", href: "#certifications" },
  { value: String(techStack.length), label: "Technologies", note: "Worked with", href: "#stack" },
  { value: "3", label: "Platforms", note: "Web, desktop, mobile", href: "#projects" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      <main className="mx-auto max-w-6xl px-5 pt-16 pb-16">
        <section id="top" className="relative py-10 md:py-14">
          <div className="relative grid items-center gap-10 md:grid-cols-[1fr_320px] md:gap-14">
            <div className="space-y-6">
              <div>
                <h1 className="font-[family-name:var(--font-pixel)] text-5xl leading-none font-medium tracking-tight md:text-7xl">
                  Diego
                </h1>
                <RoleTypewriter />
              </div>
              <p className="max-w-xl text-[15px] leading-relaxed text-zinc-500">
                Focused on building ecommerce platforms, admin tools, and desktop systems that support day-to-day business operations. I work across frontend interfaces, backend development, database management, and network infrastructure, combining software development expertise with hands-on experience in Cisco, TP-Link Omada, Dahua systems, and VSOL fiber solutions.
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-[12px] font-medium tracking-[0.16em] text-zinc-500 uppercase">
                <a href="https://github.com/futapete" target="_blank" rel="noopener noreferrer" className="hover:text-foreground">GitHub ↗</a>
                <a href="https://www.linkedin.com/in/diego-leo-yodico-80b763323/" target="_blank" rel="noopener noreferrer" className="hover:text-foreground">LinkedIn ↗</a>
                <a href="#contact" className="hover:text-foreground">Contact ↗</a>
              </div>
            </div>
            <Portrait />
          </div>
        </section>

        <section aria-label="Highlights" className="grid grid-cols-2 border-y border-zinc-200 md:grid-cols-4 dark:border-zinc-800">
          {stats.map((stat) => (
            <a key={stat.label} href={stat.href} className="group border-zinc-200 px-4 py-8 odd:border-r md:border-r md:last:border-r-0 dark:border-zinc-800">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-4xl font-semibold tracking-tight">{stat.value}</span>
                <span className="text-zinc-300 transition-transform group-hover:translate-x-0.5 dark:text-zinc-600">↗</span>
              </div>
              <p className="mt-3 text-[11px] tracking-[0.16em] text-zinc-400 uppercase">{stat.label}</p>
              <p className="text-[11px] tracking-[0.16em] text-zinc-400 uppercase">{stat.note}</p>
            </a>
          ))}
        </section>

        <section id="projects" className="scroll-mt-20 py-16">
          <SectionHeading index="01" title="projects" href="#projects" action="Featured work" />
          <ProjectDeck />
        </section>

        <section id="stack" className="scroll-mt-20 border-t border-zinc-200 py-16 dark:border-zinc-800">
          <SectionHeading index="02" title="stack" href="#stack" action={`${techStack.length} tools`} />
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
            {techStack.map((tech) => (
              <div key={tech.name} className="flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl border border-zinc-200 bg-background text-center dark:border-zinc-800">
                <span className="flex h-8 w-8 items-center justify-center">
                  {tech.src ? (
                    <img src={tech.src} alt="" className={`h-8 w-8 object-contain ${tech.invert ? "dark:invert" : ""}`} />
                  ) : (
                    tech.icon
                  )}
                </span>
                <span className="text-[11px] font-medium tracking-tight text-zinc-500">{tech.name}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="certifications" className="scroll-mt-20 border-t border-zinc-200 py-16 dark:border-zinc-800">
          <SectionHeading index="03" title="cert." href="#certifications" action={`${certifications.length} credentials`} />
          <Certifications certs={certifications} />
        </section>

        <section id="contact" className="scroll-mt-20 border-t border-zinc-200 py-20 dark:border-zinc-800">
          <SectionHeading index="04" title="contact" href="mailto:diegleo09@gmail.com" action="Send an email ↗" />
          <h2 className="font-[family-name:var(--font-pixel)] text-4xl tracking-tight md:text-6xl">Let&apos;s build something reliable.</h2>
          <p className="mt-4 max-w-lg text-zinc-500">
            Open to new work. Questions, project ideas, and hellos all land in the same inbox.
          </p>
          <a href="mailto:diegleo09@gmail.com" className="mt-8 inline-flex text-sm font-medium tracking-[0.14em] [font-variant-caps:small-caps] hover:underline">
            diegleo09@gmail.com ↗
          </a>
        </section>
      </main>

      <footer className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <span>Diego Leo Yodico</span>
          <a href="#top" className="hover:text-foreground">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}

const roles = ["Software Developer", "Technical Consultant"];

function RoleTypewriter() {
  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setText(roles[0]);
      return;
    }

    const full = roles[roleIndex];
    const atFull = text === full;
    const delay = deleting ? 42 : atFull ? 1300 : 85;

    const timer = window.setTimeout(() => {
      if (!deleting && atFull) {
        setDeleting(true);
        return;
      }
      if (deleting && text.length === 0) {
        setDeleting(false);
        setRoleIndex((index) => (index + 1) % roles.length);
        return;
      }
      const nextLength = text.length + (deleting ? -1 : 1);
      setText(full.slice(0, nextLength));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [text, deleting, roleIndex]);

  return (
    <p className="mt-3 min-h-[1.2em] max-w-xl font-[family-name:var(--font-pixel)] text-2xl leading-tight md:text-3xl" aria-label="Software Developer and Technical Consultant">
      {text}
      <span className="role-caret">|</span>
    </p>
  );
}

function SectionHeading({ index, title, href, action }: { index: string; title: string; href: string; action: string }) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4 border-b border-zinc-200 pb-4 dark:border-zinc-800">
      <h2 className="font-[family-name:var(--font-pixel)] text-2xl tracking-tight text-zinc-500 md:text-3xl">
        <span className="text-zinc-400">{index}</span>
        <span className="mx-2">—</span>
        <span className="text-foreground">{title}</span>
      </h2>
      <a href={href} className="shrink-0 text-[11px] font-medium tracking-[0.16em] text-zinc-400 uppercase hover:text-foreground">
        {action}
      </a>
    </div>
  );
}
