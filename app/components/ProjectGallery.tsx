"use client";

import { useRef, useState } from "react";

function ShotRow({ shots, title, kind }: { shots: string[]; title: string; kind: "web" | "desktop" | "mobile" }) {
  const scroller = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const wide = kind !== "mobile";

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
        className={`-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth px-4 [-ms-overflow-style:none] [scrollbar-width:none] md:mx-0 md:grid md:snap-none md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden ${wide ? "md:grid-cols-2 md:gap-4" : "md:grid-cols-3 md:gap-4 lg:grid-cols-5"}`}
      >
        {shots.map((shot) => (
          <div key={shot} className={`${wide ? "w-[86%]" : "w-[42%]"} shrink-0 snap-start overflow-hidden border border-zinc-200 bg-zinc-100 md:w-auto md:shrink dark:border-zinc-800 dark:bg-zinc-900`}>
            <img
              src={shot}
              alt={`${title} ${kind} screenshot`}
              className={`${kind === "mobile" ? "aspect-[9/20] object-cover" : kind === "desktop" ? "aspect-[16/10] object-contain" : "aspect-[2/1] object-cover"} w-full object-center`}
            />
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between md:hidden">
        <p className="text-[11px] tracking-[0.16em] text-zinc-400 uppercase">Swipe</p>
        <div className="flex max-w-[70%] flex-wrap justify-end gap-2">
          {shots.map((shot, index) => (
            <button
              key={shot}
              type="button"
              aria-label={`${kind} screenshot ${index + 1}`}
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

export function ProjectGallery({ shots, title, surface = "web" }: { shots: string[]; title: string; surface?: "web" | "desktop" }) {
  const mobile = shots.filter((shot) => shot.includes("/mobile-"));
  const screens = shots.filter((shot) => !shot.includes("/mobile-"));

  return (
    <div className="space-y-10">
      {screens.length > 0 && (
        <div>
          <h2 className="mb-4 font-[family-name:var(--font-pixel)] text-2xl">{surface === "desktop" ? "Desktop" : "Web"}</h2>
          <ShotRow shots={screens} title={title} kind={surface === "desktop" ? "desktop" : "web"} />
        </div>
      )}
      {mobile.length > 0 && (
        <div>
          <h2 className="mb-4 font-[family-name:var(--font-pixel)] text-2xl">Mobile</h2>
          <ShotRow shots={mobile} title={title} kind="mobile" />
        </div>
      )}
    </div>
  );
}
