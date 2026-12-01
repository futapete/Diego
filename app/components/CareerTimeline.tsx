"use client";

import { useState } from "react";

export type CareerItem = {
  when: string;
  title: string;
  org?: string;
  place?: string;
  body: string;
  current?: boolean;
  tech?: string[];
  thesis?: { kicker: string; title: string; tech: string[] };
};

function TechChips({ names }: { names: string[] }) {
  return (
    <p className="mt-3 flex flex-wrap gap-2">
      {names.map((name) => (
        <span key={name} className="border border-zinc-300 px-2 py-1 font-mono text-[10px] tracking-[0.12em] text-zinc-700 uppercase dark:border-zinc-600 dark:text-zinc-200">
          {name}
        </span>
      ))}
    </p>
  );
}

export function CareerTimeline({ items, collapsible = false }: { items: CareerItem[]; collapsible?: boolean }) {
  const [open, setOpen] = useState<number | null>(collapsible ? 0 : null);

  return (
    <div className="mt-8 max-w-4xl">
      {items.map((item, index) => {
        const first = index === 0;
        const expanded = !collapsible || open === index;
        return (
          <article
            key={item.title}
            className={`grid grid-cols-[16px_1fr] gap-x-4 md:grid-cols-[17rem_16px_1fr] md:gap-x-6 ${index === items.length - 1 ? "" : "pb-10"}`}
          >
            <p className="col-start-2 hidden font-mono text-[11px] leading-none font-medium tracking-[0.12em] text-zinc-600 uppercase md:col-start-1 md:block md:pt-2 md:text-right dark:text-zinc-300">
              {item.when}
            </p>
            <div className="relative col-start-1 self-stretch md:col-start-2">
              <span className={`absolute left-1/2 w-px -translate-x-1/2 bg-zinc-300 dark:bg-zinc-700 ${first ? "top-2" : "-top-10"} bottom-0`} />
              <span className={`absolute top-1 left-1/2 size-[9px] -translate-x-1/2 ${item.current ? "bg-foreground" : "border border-foreground bg-background"}`} />
            </div>
            <div className="col-start-2 min-w-0 md:col-start-3">
              <p className="mb-2 font-mono text-[11px] leading-none font-medium tracking-[0.12em] text-zinc-600 uppercase md:hidden dark:text-zinc-300">{item.when}</p>
              {collapsible ? (
                <h3 className="text-xl leading-snug font-medium tracking-tight sm:text-2xl sm:leading-none">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setOpen(expanded ? null : index)}
                    className="w-full cursor-pointer text-left"
                  >
                    {item.title}
                    {item.org && <span className="mt-2 block text-sm font-normal text-zinc-600 dark:text-zinc-300">{item.org}</span>}
                    {item.place && <span className="block text-sm font-normal text-zinc-600 dark:text-zinc-300">{item.place}</span>}
                  </button>
                </h3>
              ) : (
                <>
                  <h3 className="text-xl leading-snug font-medium tracking-tight sm:text-2xl sm:leading-none">{item.title}</h3>
                  {item.org && <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">{item.org}</p>}
                  {item.place && <p className="text-sm text-zinc-600 dark:text-zinc-300">{item.place}</p>}
                </>
              )}
              <div aria-hidden={expanded ? undefined : true} className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <div className="overflow-hidden">
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">{item.body}</p>
                  {item.tech && item.tech.length > 0 && <TechChips names={item.tech} />}
                  {item.thesis && (
                    <div className="mt-5 max-w-2xl">
                      <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-zinc-500 uppercase dark:text-zinc-400">{item.thesis.kicker}</p>
                      <p className="mt-2 text-sm font-medium leading-relaxed">{item.thesis.title}</p>
                      <TechChips names={item.thesis.tech} />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
