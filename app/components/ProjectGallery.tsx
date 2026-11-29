"use client";

import { useEffect, useRef, useState } from "react";

function Lightbox({ src, alt, onClose }: { src: string; alt: string; onClose: () => void }) {
  const [crossed, setCrossed] = useState(false);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const frame = window.requestAnimationFrame(() => setCrossed(true));
    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 sm:p-8" role="dialog" aria-modal="true" aria-label={alt} onClick={onClose}>
      <button type="button" aria-label="Close" onClick={onClose} className="absolute top-4 right-4 grid size-10 place-items-center rounded-full bg-white text-black">
        <span className="relative block size-4 transition-transform duration-500 ease-in-out" style={{ transform: crossed ? "rotate(45deg)" : "rotate(0deg)" }}>
          <span className="absolute top-1/2 left-1/2 h-0.5 w-4 bg-current" style={{ transform: "translate(-50%, -50%)" }} />
          <span className="absolute top-1/2 left-1/2 h-0.5 w-4 bg-current" style={{ transform: "translate(-50%, -50%) rotate(90deg)" }} />
        </span>
      </button>
      <img src={src} alt={alt} className="max-h-[90vh] max-w-full object-contain" onClick={(event) => event.stopPropagation()} />
    </div>
  );
}

function ShotRow({ shots, title, kind, onOpen }: { shots: string[]; title: string; kind: "web" | "desktop" | "mobile"; onOpen: (shot: string) => void }) {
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
        className={`flex w-full min-w-0 snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] md:grid md:snap-none md:overflow-visible [&::-webkit-scrollbar]:hidden ${wide ? "md:grid-cols-2 md:gap-4" : "md:grid-cols-3 md:gap-4 lg:grid-cols-5"}`}
      >
        {shots.map((shot) => (
          <button
            key={shot}
            type="button"
            aria-label={`Open ${title} ${kind} screenshot`}
            onClick={() => onOpen(shot)}
            className="w-full min-w-0 shrink-0 basis-full snap-start border border-zinc-200 bg-zinc-100 text-left md:w-auto md:basis-auto md:shrink dark:border-zinc-800 dark:bg-zinc-900"
          >
            <img src={shot} alt={`${title} ${kind} screenshot`} className="h-auto w-full" />
          </button>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-center md:hidden">
        <div className="flex max-w-full flex-wrap justify-center gap-2">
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
  const [open, setOpen] = useState<string | null>(null);
  const kind = surface === "desktop" ? "desktop" : "web";

  return (
    <div className="space-y-10">
      {screens.length > 0 && (
        <div>
          <h2 className="mb-4 text-2xl font-medium">{surface === "desktop" ? "Desktop" : "Web"}</h2>
          <ShotRow shots={screens} title={title} kind={kind} onOpen={setOpen} />
        </div>
      )}
      {mobile.length > 0 && (
        <div>
          <h2 className="mb-4 text-2xl font-medium">Mobile</h2>
          <ShotRow shots={mobile} title={title} kind="mobile" onOpen={setOpen} />
        </div>
      )}
      {open && <Lightbox src={open} alt={`${title} screenshot`} onClose={() => setOpen(null)} />}
    </div>
  );
}
