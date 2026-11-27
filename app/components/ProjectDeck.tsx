"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { projects } from "../data/projects";

export function ProjectDeck() {
  const scroller = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  function sync() {
    const el = scroller.current;
    if (!el || window.matchMedia("(min-width: 768px)").matches) return;
    const origin = el.getBoundingClientRect().left;
    let nearest = 0;
    let best = Number.POSITIVE_INFINITY;
    [...el.children].forEach((card, index) => {
      const distance = Math.abs(card.getBoundingClientRect().left - origin);
      if (distance < best) {
        best = distance;
        nearest = index;
      }
    });
    setActive(nearest);
  }

  function go(index: number) {
    const el = scroller.current;
    const card = el?.children[index] as HTMLElement | undefined;
    if (!el || !card) return;
    const left = card.getBoundingClientRect().left - el.getBoundingClientRect().left + el.scrollLeft;
    el.scrollTo({ left, behavior: "smooth" });
    setActive(index);
  }

  return (
    <div>
      <div
        ref={scroller}
        onScroll={sync}
        className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth px-4 [-ms-overflow-style:none] [scrollbar-width:none] md:mx-0 md:grid md:snap-none md:grid-cols-2 md:gap-8 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {projects.map((project, index) => (
          <article key={project.id} className="w-[86%] shrink-0 snap-start border border-zinc-200 bg-background active:scale-[0.99] md:w-auto md:shrink md:active:scale-100 dark:border-zinc-800">
            <Link href={`/projects/${project.id}`} className="group block">
              <div className="overflow-hidden border-b border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
                <img src={project.image} alt="" className={`w-full object-center transition duration-500 group-hover:scale-[1.02] group-active:scale-[1.03] ${project.category.toLowerCase().includes("desktop") ? "aspect-[16/10] object-contain" : "aspect-[2/1] object-cover"}`} />
              </div>
              <div className="p-4 sm:p-5">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-[11px] font-medium tracking-[0.14em] text-zinc-400 uppercase">{project.category}</p>
                  <span className="font-[family-name:var(--font-pixel)] text-zinc-300">0{index + 1}</span>
                </div>
                <h2 className="mt-2 text-xl font-semibold tracking-tight">{project.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-500">{project.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="border border-zinc-200 px-2 py-1 text-[10px] font-medium tracking-[0.12em] text-zinc-500 uppercase dark:border-zinc-700">
                      {tag}
                    </span>
                  ))}
                  {project.status && (
                    <span className="border border-zinc-200 px-2 py-1 text-[10px] font-medium tracking-[0.12em] text-zinc-500 uppercase dark:border-zinc-700">
                      {project.status}
                    </span>
                  )}
                </div>
                <p className="mt-5 flex items-center justify-between text-[11px] font-medium tracking-[0.14em] uppercase">
                  Open project
                  <span className="transition-transform group-hover:translate-x-0.5" aria-hidden="true">↗</span>
                </p>
              </div>
            </Link>
          </article>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between gap-4 md:hidden">
        <p className="text-[11px] tracking-[0.16em] text-zinc-400 uppercase">Swipe</p>
        <div className="flex items-center gap-2">
          {projects.map((project, index) => (
            <button
              key={project.id}
              type="button"
              aria-label={project.title}
              aria-current={index === active ? "true" : undefined}
              onClick={() => go(index)}
              className={`h-2 rounded-full transition-all ${index === active ? "w-6 bg-foreground" : "w-2 bg-zinc-300 dark:bg-zinc-700"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
