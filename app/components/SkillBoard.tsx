"use client";

import { useRef, useState, type KeyboardEvent } from "react";

import { skillGroups } from "../data/cv";

export function SkillBoard() {
  const [active, setActive] = useState(0);
  const scroller = useRef<HTMLDivElement>(null);

  function move(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next =
      event.key === "ArrowDown" || event.key === "ArrowRight"
        ? (index + 1) % skillGroups.length
        : event.key === "ArrowUp" || event.key === "ArrowLeft"
          ? (index - 1 + skillGroups.length) % skillGroups.length
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? skillGroups.length - 1
              : null;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    document.getElementById(`skill-row-${next}`)?.focus();
  }

  function sync() {
    const el = scroller.current;
    if (!el) return;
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
    <>
      <div className="mt-8 md:hidden">
        <div
          ref={scroller}
          onScroll={sync}
          className="flex snap-x snap-mandatory overflow-x-auto border border-zinc-200 scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] dark:border-zinc-800 [&::-webkit-scrollbar]:hidden"
        >
          {skillGroups.map((group, index) => (
            <article key={group.title} className="w-full shrink-0 snap-start px-5 py-5">
              <p className="font-mono text-[11px] tracking-[0.14em] text-zinc-400">0{index + 1} / 0{skillGroups.length}</p>
              <h3 className="mt-2 text-lg font-medium tracking-tight">{group.title}</h3>
              <p className="mt-4 flex flex-wrap gap-x-2.5 gap-y-1 text-sm">{group.items.join("  ")}</p>
            </article>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-center gap-1.5">
          {skillGroups.map((group, index) => (
            <button
              key={group.title}
              type="button"
              aria-label={group.title}
              aria-current={index === active ? "true" : undefined}
              onClick={() => go(index)}
              className={`h-1.5 rounded-full transition-all ${index === active ? "w-5 bg-foreground" : "w-1.5 bg-zinc-300 dark:bg-zinc-700"}`}
            />
          ))}
        </div>
      </div>

      <div className="mt-8 hidden border border-zinc-200 md:block dark:border-zinc-800">
        {skillGroups.map((group, index) => {
          const selected = active === index;
          return (
            <button
              key={group.title}
              id={`skill-row-${index}`}
              type="button"
              aria-pressed={selected}
              onClick={() => setActive(index)}
              onKeyDown={(event) => move(event, index)}
              className={`grid w-full border-b border-l-2 border-zinc-200 px-4 py-3.5 text-left last:border-b-0 md:grid-cols-[16rem_1fr] md:items-baseline md:gap-8 dark:border-zinc-800 ${selected ? "border-l-foreground" : "border-l-transparent hover:border-l-zinc-300 dark:hover:border-l-zinc-600"}`}
            >
              <span className="flex items-baseline gap-3">
                <span className="font-mono text-[11px] tracking-[0.14em] text-zinc-400">0{index + 1}</span>
                <span className={`text-sm font-medium ${selected ? "text-foreground" : "text-zinc-500"}`}>{group.title}</span>
              </span>
              <span className="mt-2 flex flex-wrap gap-x-2.5 gap-y-1 md:mt-0">
                {group.items.map((item) => (
                  <span key={item} className="text-sm text-foreground">
                    {item}
                  </span>
                ))}
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
}
