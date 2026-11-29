"use client";

import { useState } from "react";

export type CareerItem = {
  when: string;
  title: string;
  org?: string;
  place?: string;
  body: string;
  current?: boolean;
};

export function CareerTimeline({ items }: { items: CareerItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mt-8 max-w-4xl">
      {items.map((item, index) => {
        const expanded = open === index;
        const first = index === 0;
        const last = index === items.length - 1;
        return (
          <button
            key={item.title}
            type="button"
            aria-expanded={expanded}
            onClick={() => setOpen(expanded ? null : index)}
            className={`group grid w-full cursor-pointer grid-cols-[16px_1fr] gap-x-4 text-left md:grid-cols-[17rem_16px_1fr] md:gap-x-6 ${last ? "" : "pb-10"}`}
          >
            <span className="col-start-2 hidden font-mono text-[11px] leading-none font-medium tracking-[0.12em] text-zinc-500 uppercase md:col-start-1 md:block md:pt-2 md:text-right md:transition-colors md:group-hover:text-foreground">
              {item.when}
            </span>
            <span className="relative col-start-1 self-stretch md:col-start-2">
              <span className={`absolute left-1/2 w-px -translate-x-1/2 bg-zinc-200 dark:bg-zinc-800 ${first ? "top-2" : "-top-10"} ${last ? "h-2" : "bottom-0"}`} />
              <span className={`absolute top-1 left-1/2 size-[9px] -translate-x-1/2 transition-colors ${expanded || item.current ? "bg-foreground" : "border border-foreground bg-background group-hover:bg-foreground"}`} />
            </span>
            <span className="col-start-2 min-w-0 md:col-start-3">
              <span className="mb-2 block font-mono text-[11px] leading-none font-medium tracking-[0.12em] text-zinc-500 uppercase md:hidden">{item.when}</span>
              <h3 className="text-xl leading-snug font-medium tracking-tight transition-colors group-hover:underline sm:text-2xl sm:leading-none">{item.title}</h3>
              {item.org && <span className="mt-2 block text-sm text-zinc-500">{item.org}</span>}
              {item.place && <span className="block text-sm text-zinc-500">{item.place}</span>}
              <span className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <span className="overflow-hidden">
                  <span className="mt-3 block max-w-2xl text-sm leading-relaxed text-zinc-500">{item.body}</span>
                </span>
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
