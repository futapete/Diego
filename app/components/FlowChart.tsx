"use client";

import { useState } from "react";

export function FlowChart({ steps }: { steps: string[] }) {
  const [active, setActive] = useState(0);
  const step = steps[active] ?? "";

  function move(next: number) {
    setActive((next + steps.length) % steps.length);
  }

  return (
    <div
      className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/40"
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") move(active + 1);
        if (event.key === "ArrowLeft") move(active - 1);
      }}
    >
      <ol className="space-y-2 sm:hidden">
        {steps.map((label, index) => {
          const selected = index === active;
          return (
            <li key={label}>
              <button
                type="button"
                aria-current={selected ? "step" : undefined}
                onClick={() => setActive(index)}
                className={`flex w-full items-start gap-3 rounded-lg border px-3 py-2.5 text-left text-sm leading-relaxed ${
                  selected ? "border-foreground bg-foreground text-background" : "border-zinc-200 bg-background dark:border-zinc-700"
                }`}
              >
                <span className="font-mono text-[11px]">{index + 1}</span>
                <span>{label}</span>
              </button>
            </li>
          );
        })}
      </ol>
      <div className="hidden items-center sm:flex">
        {steps.map((label, index) => {
          const selected = index === active;
          const reached = index < active;
          return (
            <div key={label} className={`flex items-center ${index < steps.length - 1 ? "flex-1" : ""}`}>
              <button
                type="button"
                aria-current={selected ? "step" : undefined}
                aria-label={`Step ${index + 1}. ${label}`}
                onClick={() => setActive(index)}
                className={`grid size-8 shrink-0 place-items-center rounded-full text-xs font-medium transition ${
                  selected
                    ? "bg-foreground text-background"
                    : reached
                      ? "bg-foreground/80 text-background"
                      : "border border-zinc-300 bg-background text-zinc-500 dark:border-zinc-700"
                }`}
              >
                {index + 1}
              </button>
              {index < steps.length - 1 && (
                <span className={`mx-1.5 h-px flex-1 ${reached ? "bg-foreground" : "bg-zinc-300 dark:bg-zinc-700"}`} />
              )}
            </div>
          );
        })}
      </div>
      <p className="mt-4 hidden min-h-12 text-sm leading-relaxed sm:block">{step}</p>
      <p className="mt-2 hidden font-mono text-[11px] text-zinc-400 sm:block">
        {active + 1} / {steps.length}
      </p>
    </div>
  );
}
