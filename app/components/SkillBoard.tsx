"use client";

import { useRef, useState } from "react";

import { skillGroups } from "../data/cv";

function chipKey(group: string, name: string) {
  return `${group}:${name}`;
}

const initialOn = new Set(
  skillGroups.flatMap((group) => ("core" in group && group.core ? group.items.map((item) => chipKey(group.title, item)) : [])),
);

function ChipList({
  group,
  on,
  toggle,
}: {
  group: (typeof skillGroups)[number];
  on: Set<string>;
  toggle: (key: string) => void;
}) {
  return (
    <ul className="flex flex-wrap gap-2">
      {group.items.map((item) => {
        const key = chipKey(group.title, item);
        const active = on.has(key);
        return (
          <li key={item}>
            <button
              type="button"
              aria-pressed={active}
              onClick={() => toggle(key)}
              className={`inline-flex max-w-full cursor-pointer items-center border px-2.5 py-1.5 font-mono text-[10px] leading-snug tracking-[0.12em] uppercase transition-colors motion-reduce:transition-none ${active ? "border-foreground bg-foreground text-background" : "border-zinc-300 text-zinc-700 hover:border-foreground dark:border-zinc-600 dark:text-zinc-200"}`}
            >
              {item}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export function SkillBoard() {
  const [on, setOn] = useState(initialOn);
  const [active, setActive] = useState(0);
  const scroller = useRef<HTMLDivElement>(null);

  function toggle(key: string) {
    setOn((current) => {
      const next = new Set(current);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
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
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left, behavior: reduce ? "auto" : "smooth" });
    setActive(index);
  }

  return (
    <>
      <div className="mt-8 md:hidden">
        <div
          ref={scroller}
          onScroll={sync}
          className="flex snap-x snap-mandatory overflow-x-auto border border-zinc-200 scroll-smooth motion-reduce:scroll-auto [-ms-overflow-style:none] [scrollbar-width:none] dark:border-zinc-800 [&::-webkit-scrollbar]:hidden"
        >
          {skillGroups.map((group, index) => (
            <article key={group.title} className="flex w-full shrink-0 snap-start flex-col px-4 py-5 sm:px-5">
              <p className="font-mono text-[11px] tracking-[0.14em] text-zinc-500 tabular-nums dark:text-zinc-400">
                {String(index + 1).padStart(2, "0")} / {String(skillGroups.length).padStart(2, "0")}
              </p>
              <h3 className="mt-2 text-lg font-medium tracking-tight">{group.title}</h3>
              <div className="mt-4">
                <ChipList group={group} on={on} toggle={toggle} />
              </div>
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
              className={`h-1.5 rounded-full transition-all motion-reduce:transition-none ${index === active ? "w-5 bg-foreground" : "w-1.5 bg-zinc-300 dark:bg-zinc-700"}`}
            />
          ))}
        </div>
      </div>

      <div className="mt-8 hidden border border-zinc-200 md:block dark:border-zinc-800">
        {skillGroups.map((group, index) => (
          <article
            key={group.title}
            className="grid grid-cols-1 gap-3 border-b border-zinc-200 px-4 py-4 last:border-b-0 sm:px-5 md:grid-cols-[17rem_minmax(0,1fr)] md:items-center md:gap-8 dark:border-zinc-800"
          >
            <h3 className="flex items-baseline gap-3">
              <span className="w-7 shrink-0 font-mono text-[11px] tracking-[0.14em] text-zinc-500 tabular-nums dark:text-zinc-400">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-sm font-medium tracking-tight">{group.title}</span>
            </h3>
            <ChipList group={group} on={on} toggle={toggle} />
          </article>
        ))}
      </div>
    </>
  );
}