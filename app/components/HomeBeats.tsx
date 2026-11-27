"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { projects } from "../data/projects";

const services = [
  {
    title: "Software Development",
    text: "Desktop and mobile systems for daily operations, including POS, inventory, payroll, and task assignment.",
  },
  {
    title: "Web Development",
    text: "Ecommerce storefronts, product catalogs, carts, checkout, and the admin tools that keep them running.",
  },
  {
    title: "System Integration",
    text: "Connecting web, desktop, and mobile workflows through databases, admin panels, and REST APIs.",
  },
  {
    title: "IT Infrastructure",
    text: "Hands-on network and systems work with Cisco, TP-Link Omada, Dahua, and VSOL fiber.",
  },
];

function useSnapIndex() {
  const scroller = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  function sync() {
    const el = scroller.current;
    if (!el || window.matchMedia("(min-width: 768px)").matches) return;
    const cards = [...el.children] as HTMLElement[];
    const origin = el.getBoundingClientRect().left;
    let nearest = 0;
    let best = Number.POSITIVE_INFINITY;
    cards.forEach((card, index) => {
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

  return { scroller, active, sync, go };
}

function Dots({ count, active, onPick }: { count: number; active: number; onPick: (index: number) => void }) {
  return (
    <div className="mt-4 flex items-center justify-between gap-4 md:hidden">
      <p className="text-[11px] tracking-[0.16em] text-zinc-400 uppercase">Swipe</p>
      <div className="flex items-center gap-2">
        {Array.from({ length: count }, (_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Show item ${index + 1}`}
            aria-current={index === active ? "true" : undefined}
            onClick={() => onPick(index)}
            className={`h-2 rounded-full transition-all ${index === active ? "w-6 bg-foreground" : "w-2 bg-zinc-300 dark:bg-zinc-700"}`}
          />
        ))}
      </div>
    </div>
  );
}

export function ServiceDeck() {
  const { scroller, active, sync, go } = useSnapIndex();

  return (
    <div>
      <div
        ref={scroller}
        onScroll={sync}
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] md:grid md:snap-none md:grid-cols-2 md:gap-px md:overflow-visible md:border md:border-zinc-200 md:bg-zinc-200 md:dark:border-zinc-800 md:dark:bg-zinc-800 [&::-webkit-scrollbar]:hidden"
      >
        {services.map((service, index) => (
          <article
            key={service.title}
            className={`w-[84%] shrink-0 snap-start border border-zinc-200 bg-background p-5 active:scale-[0.99] dark:border-zinc-800 md:w-auto md:shrink md:border-0 md:p-6 md:active:scale-100 ${index === active ? "md:bg-background" : ""}`}
          >
            <p className="font-[family-name:var(--font-pixel)] text-3xl text-zinc-300 md:text-[11px] md:tracking-[0.16em] md:text-zinc-400">0{index + 1}</p>
            <h3 className="mt-3 font-[family-name:var(--font-pixel)] text-2xl md:text-xl">{service.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-500">{service.text}</p>
          </article>
        ))}
      </div>
      <Dots count={services.length} active={active} onPick={go} />
    </div>
  );
}

export function FeaturedDeck() {
  const { scroller, active, sync, go } = useSnapIndex();

  return (
    <div>
      <div
        ref={scroller}
        onScroll={sync}
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] md:grid md:snap-none md:grid-cols-2 md:gap-8 md:overflow-visible [&::-webkit-scrollbar]:hidden"
      >
        {projects.map((project, index) => (
          <Link
            key={project.id}
            href={`/projects/${project.id}`}
            className="group block w-[86%] shrink-0 snap-start active:scale-[0.99] md:w-auto md:shrink md:active:scale-100"
          >
            <div className="overflow-hidden border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
              <img src={project.image} alt="" className={`w-full object-center transition duration-500 group-active:scale-[1.03] md:group-hover:scale-[1.02] ${project.category.toLowerCase().includes("desktop") ? "aspect-[16/10] object-contain" : "aspect-[2/1] object-cover"}`} />
            </div>
            <div className="mt-4 flex items-baseline justify-between gap-3">
              <h3 className="text-lg font-semibold tracking-tight">{project.title}</h3>
              <span className="text-[11px] tracking-[0.16em] text-zinc-400">0{index + 1}</span>
            </div>
            <p className="mt-1 text-[11px] font-medium tracking-[0.14em] text-zinc-400 uppercase">{project.category}</p>
            <p className="mt-2 text-sm leading-relaxed text-zinc-500">{project.description}</p>
            <p className="mt-3 text-[11px] font-medium tracking-[0.14em] uppercase md:hidden">Open project ↗</p>
          </Link>
        ))}
      </div>
      <Dots count={projects.length} active={active} onPick={go} />
    </div>
  );
}

export function NextBeat() {
  return (
    <div>
      <h2 className="max-w-3xl font-[family-name:var(--font-pixel)] text-3xl tracking-tight sm:text-4xl md:text-5xl">
        Have a system to build or a network to sort out?
      </h2>
      <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-zinc-500">
        I am open to software projects and technical consulting. Send a note and we can talk through the work.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:max-w-md md:max-w-none md:flex-row">
        <Link
          href="/contact"
          className="group flex items-center justify-between gap-4 bg-foreground px-5 py-5 text-background active:translate-y-0.5 md:inline-flex md:w-auto md:rounded-full md:py-2.5"
        >
          <span>
            <span className="block text-[11px] tracking-[0.16em] uppercase opacity-70 md:hidden">Open to work</span>
            <span className="text-base font-medium md:text-sm">Start a conversation</span>
          </span>
          <span className="text-xl transition-transform group-active:translate-x-1 md:text-sm" aria-hidden="true">↗</span>
        </Link>
        <Link
          href="/portfolio"
          className="flex items-center justify-between gap-4 border border-zinc-300 px-5 py-5 text-sm font-medium active:bg-zinc-100 md:hidden dark:border-zinc-700 dark:active:bg-zinc-900"
        >
          See the work
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </div>
  );
}
