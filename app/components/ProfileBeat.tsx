"use client";

import { useRef, useState } from "react";

const beats = [
  {
    kicker: "Role",
    title: "Software Developer and Technical Consultant",
    text: "Transforms business requirements into practical software solutions.",
  },
  {
    kicker: "Build",
    title: "Systems for daily operations",
    text: "Custom ecommerce systems, business applications, and management tools designed to improve workflows and operational efficiency.",
  },
  {
    kicker: "Scope",
    title: "From interface to infrastructure",
    text: "Full-stack development, system integration, database management, and IT infrastructure.",
  },
  {
    kicker: "Networks",
    title: "Hands-on network work",
    text: "Practical experience with Cisco, TP-Link Omada, Dahua, and VSOL.",
  },
];

export function ProfileBeat() {
  const scroller = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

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
    <div>
      <div className="mt-4 hidden max-w-3xl space-y-4 text-[15px] leading-relaxed text-zinc-500 md:block">
        <p>
          A Software Developer and Technical Consultant who transforms business requirements into practical software solutions. Experienced in developing custom ecommerce systems, business applications, and management tools designed to improve workflows and operational efficiency.
        </p>
        <p>
          My work combines full-stack development, system integration, database management, and IT infrastructure. I also bring practical experience in network technologies and solutions from Cisco, TP-Link Omada, Dahua, and VSOL.
        </p>
      </div>

      <div className="md:hidden">
        <div
          ref={scroller}
          onScroll={sync}
          className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth px-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {beats.map((beat, index) => (
            <article key={beat.kicker} className="w-[84%] shrink-0 snap-start border border-zinc-200 bg-background p-5 active:scale-[0.99] dark:border-zinc-800">
              <p className="font-[family-name:var(--font-pixel)] text-3xl text-zinc-300">0{index + 1}</p>
              <p className="mt-4 text-[11px] font-medium tracking-[0.16em] text-zinc-400 uppercase">{beat.kicker}</p>
              <h3 className="mt-2 text-lg font-semibold tracking-tight">{beat.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-500">{beat.text}</p>
            </article>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between gap-4">
          <p className="text-[11px] tracking-[0.16em] text-zinc-400 uppercase">Swipe</p>
          <div className="flex items-center gap-2">
            {beats.map((beat, index) => (
              <button
                key={beat.kicker}
                type="button"
                aria-label={beat.kicker}
                aria-current={index === active ? "true" : undefined}
                onClick={() => go(index)}
                className={`h-2 rounded-full transition-all ${index === active ? "w-6 bg-foreground" : "w-2 bg-zinc-300 dark:bg-zinc-700"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
