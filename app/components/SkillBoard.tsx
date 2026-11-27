"use client";

import { useRef, useState, type KeyboardEvent } from "react";

const skillGroups = [
  { title: "Programming Languages", items: ["JavaScript", "PHP", "Java", "SQL", "C++"] },
  { title: "Frontend Development", items: ["React.js", "Next.js", "Vue.js", "HTML5", "CSS3", "Tailwind CSS"] },
  { title: "Backend Development", items: ["Laravel", "CodeIgniter", "Node.js", "Express.js", "REST API Development"] },
  { title: "Database Management", items: ["MySQL", "SQLite", "Database Design", "Database Integration", "Data Synchronization"] },
  { title: "Desktop & Application Development", items: ["Electron.js", "React", "Vite", "Desktop Application Integration"] },
  { title: "Mobile Application Development", items: ["Flutter", "Dart", "Kotlin", "Android Development", "Cross-Platform Application Development"] },
  { title: "Networking & Infrastructure", items: ["Cisco Networking", "TP-Link Omada", "VLAN Configuration", "Network Troubleshooting", "VPN & WireGuard", "Fiber Optic Networking (VSOL)"] },
  { title: "Systems & Integrations", items: ["POS & Inventory Systems", "E-commerce Development", "HR & Attendance Systems", "Payment Gateway Integration", "Third-party API Integration", "Biometric Device Integration (ZKTeco / Dahua)"] },
  { title: "Development Tools", items: ["Git & GitHub", "Visual Studio Code", "Postman", "Linux / Ubuntu", "XAMPP", "VPS Management"] },
];

export function SkillBoard() {
  const [active, setActive] = useState(0);
  const group = skillGroups[active];

  function move(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next =
      event.key === "ArrowDown" || event.key === "ArrowRight"
        ? (index + 1) % skillGroups.length
        : event.key === "ArrowUp" || event.key === "ArrowLeft"
          ? (index - 1 + skillGroups.length) % skillGroups.length
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? skillGroups.length - 1
              : null;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    document.getElementById(`skill-tab-${next}`)?.focus();
  }

  const scroller = useRef<HTMLDivElement>(null);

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
    <>
    <div className="mt-8 md:hidden">
      <div
        ref={scroller}
        onScroll={sync}
        className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth px-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {skillGroups.map((item, index) => (
          <article key={item.title} className="w-[84%] shrink-0 snap-start border border-zinc-200 bg-background p-5 active:scale-[0.99] dark:border-zinc-800">
            <p className="font-[family-name:var(--font-pixel)] text-3xl text-zinc-300">0{index + 1}</p>
            <h3 className="mt-4 text-lg font-semibold tracking-tight">{item.title}</h3>
            <ul className="mt-4 space-y-2">
              {item.items.map((skill) => (
                <li key={skill} className="border border-zinc-200 px-3 py-2.5 text-sm dark:border-zinc-800">{skill}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between gap-4">
        <p className="text-[11px] tracking-[0.16em] text-zinc-400 uppercase">Swipe</p>
        <div className="flex items-center gap-2">
          {skillGroups.map((item, index) => (
            <button
              key={item.title}
              type="button"
              aria-label={item.title}
              aria-current={index === active ? "true" : undefined}
              onClick={() => go(index)}
              className={`h-2 rounded-full transition-all ${index === active ? "w-6 bg-foreground" : "w-2 bg-zinc-300 dark:bg-zinc-700"}`}
            />
          ))}
        </div>
      </div>
    </div>

    <div className="mt-8 hidden gap-6 md:grid md:grid-cols-[minmax(0,280px)_1fr] md:gap-10">
      <div role="tablist" aria-label="Technical skill groups" className="flex flex-col border border-zinc-200 dark:border-zinc-800">
        {skillGroups.map((item, index) => {
          const selected = index === active;
          return (
            <button
              key={item.title}
              id={`skill-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="skill-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={(event) => move(event, index)}
              className={`flex items-baseline gap-3 border-b border-zinc-200 px-4 py-3 text-left text-sm last:border-b-0 dark:border-zinc-800 ${selected ? "bg-foreground text-background" : "hover:bg-zinc-100 dark:hover:bg-zinc-900"}`}
            >
              <span className={`text-[11px] tracking-[0.16em] ${selected ? "text-background/60" : "text-zinc-400"}`}>0{index + 1}</span>
              <span className="font-medium">{item.title}</span>
            </button>
          );
        })}
      </div>

      <div id="skill-panel" role="tabpanel" aria-labelledby={`skill-tab-${active}`} className="min-w-0 border border-zinc-200 p-5 sm:p-8 dark:border-zinc-800">
        <p className="text-[11px] tracking-[0.16em] text-zinc-400 uppercase">0{active + 1} / 0{skillGroups.length}</p>
        <h3 className="mt-3 font-[family-name:var(--font-pixel)] text-2xl sm:text-3xl">{group.title}</h3>
        <ul className="mt-6 grid gap-2 sm:grid-cols-2">
          {group.items.map((item) => (
            <li key={item} className="border border-zinc-200 px-3 py-3 text-sm dark:border-zinc-800">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
    </>
  );
}
