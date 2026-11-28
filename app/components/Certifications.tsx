"use client";

import { useRef, useState } from "react";
import type { Certification } from "../data/certifications";

export function Certifications({ certs }: { certs: Certification[] }) {
  const scroller = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [open, setOpen] = useState<Certification | null>(null);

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
    setActiveIndex(nearest);
  }

  function go(index: number) {
    const el = scroller.current;
    const card = el?.children[index] as HTMLElement | undefined;
    if (!el || !card) return;
    const left = card.getBoundingClientRect().left - el.getBoundingClientRect().left + el.scrollLeft;
    el.scrollTo({ left, behavior: "smooth" });
    setActiveIndex(index);
  }

  return (
    <div>
      <div
        ref={scroller}
        onScroll={sync}
        className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth px-4 [-ms-overflow-style:none] [scrollbar-width:none] md:mx-0 md:grid md:snap-none md:grid-cols-2 md:gap-8 md:overflow-visible md:px-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden"
      >
        {certs.map((cert, index) => (
          <button
            key={cert.title}
            type="button"
            onClick={() => setOpen(cert)}
            className="flex h-full w-[86%] shrink-0 snap-start flex-col border border-zinc-200 bg-background text-left active:scale-[0.99] md:w-auto md:shrink md:active:scale-100 dark:border-zinc-800"
          >
            <div className="border-b border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
              <img src={cert.image} alt="" className="aspect-square w-full object-contain p-4" />
            </div>
            <div className="flex flex-1 flex-col p-4">
              <div className="flex items-baseline justify-between gap-3">
                <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-zinc-400 uppercase">{cert.issuer}</p>
                <span className="font-mono text-zinc-300">0{index + 1}</span>
              </div>
              <h3 className="mt-2 line-clamp-3 min-h-[4.5rem] text-lg font-semibold tracking-tight">{cert.title}</h3>
              <p className="mt-2 text-sm text-zinc-500">{cert.validThrough ? `Valid through ${cert.validThrough}` : "Certificate"}</p>
              <p className="mt-auto flex items-center justify-between pt-5 text-[11px] font-medium tracking-[0.14em] uppercase">
                View certificate
                <span aria-hidden="true">↗</span>
              </p>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between gap-4 md:hidden">
        <p className="font-mono text-[11px] tracking-[0.16em] text-zinc-400 uppercase">Swipe</p>
        <div className="flex items-center gap-2">
          {certs.map((cert, index) => (
            <button
              key={cert.title}
              type="button"
              aria-label={cert.title}
              aria-current={index === activeIndex ? "true" : undefined}
              onClick={() => go(index)}
              className={`h-2 rounded-full transition-all ${index === activeIndex ? "w-6 bg-foreground" : "w-2 bg-zinc-300 dark:bg-zinc-700"}`}
            />
          ))}
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-background">
          <div className="mx-auto flex min-h-full max-w-3xl flex-col px-4 py-5 sm:px-5">
            <div className="flex items-center justify-between gap-4">
              <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-zinc-400 uppercase">Certificate</p>
              <button type="button" onClick={() => setOpen(null)} className="border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700">
                Close
              </button>
            </div>
            <h2 className="mt-6 text-2xl font-semibold tracking-tight">{open.title}</h2>
            <p className="mt-2 font-mono text-sm break-words text-zinc-500">
              {open.issuer}
              {open.validThrough ? ` · Valid through ${open.validThrough}` : ""}
              {open.credentialId ? ` · ${open.credentialId}` : ""}
            </p>
            <div className="mt-6 flex justify-center border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
              <img src={open.image} alt={open.title} className="max-h-[70vh] w-auto max-w-full object-contain" />
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              {open.pdf && (
                <a href={open.pdf} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between bg-foreground px-5 py-4 text-sm font-medium text-background">
                  Open PDF
                  <span aria-hidden="true">↗</span>
                </a>
              )}
              {open.link && (
                <a
                  href={open.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between border border-zinc-300 px-5 py-4 text-sm font-medium dark:border-zinc-700"
                >
                  {open.pdf ? "Verify" : "View credential"}
                  <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
