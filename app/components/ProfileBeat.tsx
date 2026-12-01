"use client";

import { useState, type KeyboardEvent } from "react";

import { profileBeats as beats } from "../data/cv";

export function ProfileBeat() {
  const [active, setActive] = useState(0);

  function move(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next =
      event.key === "ArrowDown" || event.key === "ArrowRight"
        ? (index + 1) % beats.length
        : event.key === "ArrowUp" || event.key === "ArrowLeft"
          ? (index - 1 + beats.length) % beats.length
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? beats.length - 1
              : null;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    document.getElementById(`profile-tab-${next}`)?.focus();
  }

  return (
    <div className="mt-8 border border-zinc-200 dark:border-zinc-800">
      <div role="tablist" aria-label="Profile" className="grid grid-cols-4">
        {beats.map((item, index) => {
          const selected = index === active;
          return (
            <button
              key={item.kicker}
              id={`profile-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="profile-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={(event) => move(event, index)}
              className={`h-12 px-2 text-center font-mono text-[11px] font-medium tracking-[0.12em] whitespace-nowrap uppercase transition-colors motion-reduce:transition-none sm:h-14 sm:px-4 sm:tracking-[0.16em] ${selected ? "text-foreground" : "text-zinc-500 hover:text-foreground dark:text-zinc-400"}`}
            >
              {item.kicker}
            </button>
          );
        })}
      </div>
      <div className="h-px bg-zinc-200 dark:bg-zinc-800">
        <div className="h-0.5 w-1/4 bg-foreground transition-transform duration-300 ease-out motion-reduce:transition-none" style={{ transform: `translateX(${active * 100}%)` }} />
      </div>
      <div id="profile-panel" role="tabpanel" aria-labelledby={`profile-tab-${active}`} className="grid px-5 py-6 sm:px-8 sm:py-8">
        {beats.map((item, index) => {
          const selected = index === active;
          return (
            <div key={item.kicker} className={`col-start-1 row-start-1 transition-opacity duration-300 motion-reduce:transition-none ${selected ? "opacity-100" : "pointer-events-none opacity-0"}`} aria-hidden={selected ? undefined : true}>
              <p className="font-mono text-[11px] tracking-[0.16em] text-zinc-500 dark:text-zinc-400">0{index + 1} / 0{beats.length}</p>
              <h3 className="mt-3 max-w-3xl text-2xl font-medium tracking-tight sm:text-4xl">{item.title}</h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-500 sm:text-[15px]">{item.text}</p>
            </div>
          );
        })}
        <a href="/cv" className="col-start-1 row-start-2 mt-6 inline-flex w-fit items-center gap-2 bg-foreground px-4 py-2.5 font-mono text-[11px] font-medium tracking-[0.16em] text-background uppercase">
          Download CV <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  );
}
