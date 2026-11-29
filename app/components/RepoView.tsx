"use client";

import Link from "next/link";
import { useState } from "react";
import { CodeBlock } from "./CodeBlock";
import { FlowChart } from "./FlowChart";
import { ProjectGallery } from "./ProjectGallery";
import { projects } from "../data/projects";

type Project = (typeof projects)[number];

const languageColor: Record<string, string> = {
  Laravel: "#FF2D20",
  Expo: "#4630EB",
  Blade: "#F05340",
  Android: "#3DDC84",
  Inertia: "#9553E9",
  "Tailwind CSS": "#06B6D4",
  MySQL: "#4479A1",
  "REST API Integration": "#6e7781",
  "Node.js": "#5FA04E",
  "Express.js": "#6e7781",
  Electron: "#47848F",
  React: "#61DAFB",
  SQLite: "#003B57",
};

function shares(count: number) {
  const base = Math.floor(100 / count);
  const extra = 100 - base * count;
  return Array.from({ length: count }, (_, index) => base + (index < extra ? 1 : 0));
}

export function RepoView({ project }: { project: Project }) {
  const [tab, setTab] = useState<"code" | "screens">("code");
  const parts = shares(project.tags.length);
  const surface = project.category.toLowerCase().includes("desktop") ? "desktop" : "web";

  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <h1 className="text-xl font-semibold tracking-tight">{project.title}</h1>
        <span className="rounded-full border border-zinc-300 px-2 py-0.5 text-xs font-medium text-zinc-500 dark:border-zinc-700">
          {project.status ?? "Public"}
        </span>
      </div>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-500">{project.description}</p>

      <div className="mt-5 flex gap-1 border-b border-zinc-200 dark:border-zinc-800">
        {(
          [
            ["code", "Code"],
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

        <aside className="lg:sticky lg:top-24">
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
          <div className="mt-6 flex h-2 overflow-hidden rounded-full">
            {project.tags.map((tag, index) => (
              <span key={tag} style={{ width: `${parts[index]}%`, backgroundColor: languageColor[tag] ?? "#6e7781" }} />
            ))}
          </div>
          <ul className="mt-3 space-y-1.5">
            {project.tags.map((tag, index) => (
              <li key={tag} className="flex items-center gap-2 text-xs text-zinc-500">
                <span className="size-2 rounded-full" style={{ backgroundColor: languageColor[tag] ?? "#6e7781" }} />
                <span className="text-foreground">{tag}</span>
                <span className="ml-auto">{parts[index]}%</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
