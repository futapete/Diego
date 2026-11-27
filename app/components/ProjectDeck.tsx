"use client";

import Link from "next/link";
import { useState } from "react";
import { projects } from "../data/projects";

function offsetOf(index: number, active: number, total: number) {
  let delta = index - active;
  if (delta > total / 2) delta -= total;
  if (delta < -total / 2) delta += total;
  return delta;
}

export function ProjectDeck() {
  const [active, setActive] = useState(0);
  const total = projects.length;

  function step(direction: number) {
    setActive((current) => (current + direction + total) % total);
  }

  return (
    <div className="space-y-6">
      <div className="relative mx-auto h-[540px] max-w-5xl overflow-hidden sm:h-[580px]">
        {projects.map((project, index) => {
          const delta = offsetOf(index, active, total);
          const visible = Math.abs(delta) <= 1;
          return (
            <article
              key={project.id}
              className="absolute top-4 left-1/2 w-[min(86%,420px)] rounded-3xl border border-zinc-200 bg-background p-3 shadow-xl transition-all duration-500 dark:border-zinc-800"
              style={{
                transform: `translateX(calc(-50% + ${delta * 46}%)) scale(${delta === 0 ? 1 : 0.92})`,
                zIndex: 10 - Math.abs(delta),
                opacity: visible ? (delta === 0 ? 1 : 0.45) : 0,
                pointerEvents: visible ? "auto" : "none",
                filter: delta === 0 ? "none" : "grayscale(0.35)",
              }}
            >
              <button
                type="button"
                className="block w-full text-left"
                onClick={() => delta !== 0 && setActive(index)}
                aria-label={delta === 0 ? project.title : `Show ${project.title}`}
              >
                <div className="mb-3 flex flex-wrap gap-1.5">
                  <span className="rounded-full bg-foreground px-2.5 py-1 text-[10px] font-semibold tracking-wide text-background uppercase">
                    #{index + 1} {project.category}
                  </span>
                  {project.tags.slice(0, 2).map((tag) => (
                    <span key={tag} className="rounded-full border border-zinc-200 px-2.5 py-1 text-[10px] font-medium tracking-wide text-zinc-500 uppercase dark:border-zinc-700">
                      {tag}
                    </span>
                  ))}
                  {project.status && (
                    <span className="rounded-full border border-zinc-200 px-2.5 py-1 text-[10px] font-medium tracking-wide text-zinc-500 uppercase dark:border-zinc-700">
                      {project.status}
                    </span>
                  )}
                </div>
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-900">
                  <img src={project.image} alt="" className="absolute inset-0 h-full w-full object-cover object-center" />
                </div>
                <h3 className="mt-4 text-lg font-semibold tracking-tight">{project.title}</h3>
                <p className="mt-1 line-clamp-3 text-sm leading-relaxed text-zinc-500">{project.description}</p>
              </button>
              <div className="mt-4 flex items-center justify-between text-[11px] font-semibold tracking-[0.14em] text-zinc-500 uppercase">
                <Link href={`/projects/${project.id}`} className="text-foreground hover:underline">
                  View details ↗
                </Link>
                <span>{delta === 0 ? "Open the project" : "Click to focus"}</span>
              </div>
            </article>
          );
        })}
      </div>

      <div className="flex items-center justify-center gap-3">
        <button type="button" onClick={() => step(-1)} aria-label="Previous project" className="rounded-full px-3 py-1 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-800">
          ←
        </button>
        {projects.map((project, index) => (
          <button
            key={project.id}
            type="button"
            aria-label={`Go to ${project.title}`}
            onClick={() => setActive(index)}
            className={`h-2 rounded-full transition-all ${index === active ? "w-6 bg-foreground" : "w-2 bg-zinc-300 dark:bg-zinc-600"}`}
          />
        ))}
        <button type="button" onClick={() => step(1)} aria-label="Next project" className="rounded-full px-3 py-1 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-800">
          →
        </button>
      </div>
    </div>
  );
}
