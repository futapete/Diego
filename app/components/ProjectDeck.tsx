import Link from "next/link";
import { projects } from "../data/projects";
import { ViewCounter } from "./ViewCounter";

export function ProjectDeck({ views }: { views: Record<string, number | null> }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 md:gap-8">
      {projects.map((project, index) => (
        <article key={project.id} className="min-w-0 border border-zinc-200 bg-background dark:border-zinc-800">
          <Link href={`/projects/${project.id}`} className="group block">
            <div className="overflow-hidden border-b border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
              <img src={project.image} alt="" className={project.title === "TaskFlow" ? "h-auto w-full" : `aspect-[2/1] w-full object-center transition duration-500 group-hover:scale-[1.02] group-active:scale-[1.03] ${project.category.toLowerCase().includes("desktop") ? "object-contain" : "object-cover"}`} />
            </div>
            <div className="p-4 sm:p-5">
              <div className="flex items-baseline justify-between gap-3">
                <p className="min-w-0 font-mono text-[11px] font-medium tracking-[0.14em] text-zinc-400 uppercase">{project.category}</p>
                <span className="shrink-0 font-mono text-zinc-300">0{index + 1}</span>
              </div>
              <h2 className="mt-2 text-xl font-semibold tracking-tight">{project.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-500">{project.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.languages.map((language) => (
                  <span key={language.name} className="border border-zinc-200 px-2 py-1 font-mono text-[10px] font-medium tracking-[0.12em] text-zinc-500 uppercase dark:border-zinc-700">
                    {language.name}
                  </span>
                ))}
                {project.status && (
                  <span className="border border-zinc-200 px-2 py-1 font-mono text-[10px] font-medium tracking-[0.12em] text-zinc-500 uppercase dark:border-zinc-700">
                    {project.status}
                  </span>
                )}
              </div>
              <div className="mt-5 flex items-center justify-between gap-3">
                <p className="flex items-center gap-2 text-[11px] font-medium tracking-[0.14em] uppercase">
                  Open project
                  <span className="transition-transform group-hover:translate-x-0.5" aria-hidden="true">↗</span>
                </p>
                <ViewCounter count={views[`/projects/${project.id}`] ?? null} />
              </div>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}
