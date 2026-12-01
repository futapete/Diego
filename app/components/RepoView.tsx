"use client";

import Link from "next/link";
import { useState } from "react";
import { CodeBlock } from "./CodeBlock";
import { ViewCounter } from "./ViewCounter";
import { FlowChart } from "./FlowChart";
import { ProjectGallery } from "./ProjectGallery";
import { projects } from "../data/projects";

type Project = (typeof projects)[number];

const languageColor: Record<string, string> = {
  PHP: "#4F5D95",
  TypeScript: "#3178C6",
  JavaScript: "#f1e05a",
  Blade: "#f7523f",
  CSS: "#563d7c",
  Shell: "#89e051",
  YAML: "#cb171e",
  SQL: "#e38c00",
  HTML: "#e34c26",
};

export function RepoView({ project, views }: { project: Project; views: number | null }) {
  const [tab, setTab] = useState<"code" | "screens">("code");
  const surface = project.category.toLowerCase().includes("desktop") ? "desktop" : "web";

  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <h1 className="text-xl font-semibold tracking-tight">{project.title}</h1>
        <span className="rounded-full border border-zinc-300 px-2 py-0.5 text-xs font-medium text-zinc-500 dark:border-zinc-700">
          {project.status ?? "Public"}
        </span>
        <span className="sm:ml-auto">
          <ViewCounter count={views} />
        </span>
      </div>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-500">{project.description}</p>

      <div className="mt-5 flex gap-1 border-b border-zinc-200 dark:border-zinc-800">
        {(
          [
            ["code", "Snippets"],
            ["screens", "Screenshots"],
          ] as const
        ).map(([id, label]) => {
          const selected = tab === id;
          return (
            <button
              key={id}
              type="button"
              aria-selected={selected}
              onClick={() => setTab(id)}
              className={`-mb-px border-b-2 px-3 py-2 text-sm ${selected ? "border-foreground font-medium" : "border-transparent text-zinc-500 hover:border-zinc-300"}`}
            >
              {label}
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div className="min-w-0">
          {tab === "code" ? (
            <div className="space-y-4">
              <article className="overflow-hidden rounded-md border border-zinc-200 dark:border-zinc-800">
                <header className="border-b border-zinc-200 bg-zinc-50 px-4 py-3 text-sm font-medium dark:border-zinc-800 dark:bg-zinc-900">README.md</header>
                <div className="space-y-6 p-4 sm:p-6">
                  <p className="text-sm leading-relaxed whitespace-pre-line text-zinc-600 dark:text-zinc-300">{project.details}</p>
                  <FlowChart steps={project.flow} />
                  {project.docs && (
                    <div className="grid border border-zinc-200 sm:grid-cols-2 dark:border-zinc-800">
                      <div className="border-b border-zinc-200 p-4 sm:border-r sm:border-b-0 dark:border-zinc-800">
                        <h2 className="text-sm font-semibold">Problem</h2>
                        <p className="mt-2 text-sm leading-relaxed text-zinc-500">{project.docs.problem}</p>
                      </div>
                      <div className="p-4">
                        <h2 className="text-sm font-semibold">Solution</h2>
                        <p className="mt-2 text-sm leading-relaxed text-zinc-500">{project.docs.solution}</p>
                      </div>
                    </div>
                  )}
                </div>
              </article>
              {project.docs && (
                <div>
                  <CodeBlock filename={project.docs.filename} code={project.docs.code} />
                </div>
              )}
            </div>
          ) : (
            <ProjectGallery shots={project.screenshots} title={project.title} surface={surface} />
          )}
        </div>

        <aside>
          <h2 className="text-sm font-semibold">About</h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-500">{project.description}</p>
          {project.link && (
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="mt-3 block text-sm font-medium hover:underline">
              {project.link.replace(/^https?:\/\//, "")}
            </a>
          )}
          <Link href="/contact" className="mt-2 block text-sm text-zinc-500 hover:text-foreground hover:underline">
            Start a project like this
          </Link>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                {tag}
              </span>
            ))}
          </div>
          <h2 className="mt-6 text-sm font-semibold">Languages</h2>
          <div className="mt-3 flex h-2 overflow-hidden rounded-full">
            {project.languages.map((language) => (
              <span key={language.name} style={{ width: `${language.share}%`, backgroundColor: languageColor[language.name] ?? "#6e7781" }} />
            ))}
          </div>
          <ul className="mt-3 space-y-1.5">
            {project.languages.map((language) => (
              <li key={language.name} className="flex items-center gap-2 text-xs text-zinc-500">
                <span className="size-2 rounded-full" style={{ backgroundColor: languageColor[language.name] ?? "#6e7781" }} />
                <span className="text-foreground">{language.name}</span>
                <span className="ml-auto">{language.share.toFixed(1)}%</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
