"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Navigation } from "./components/Navigation";
import { Footer } from "./components/Footer";
import { Portrait } from "./components/OwlIllustration";
import { StackSlider } from "./components/StackSlider";
import { NextBeat, ServiceDeck } from "./components/HomeBeats";
import { VisitStats } from "./components/VisitStats";

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    function place() {
      const photo = hero?.querySelector<HTMLImageElement>("[data-portrait]");
      const stack = hero?.querySelector<HTMLElement>("[data-hero-stack]");
      if (!hero || !photo) return;
      const heroBox = hero.getBoundingClientRect();
      const photoBox = photo.getBoundingClientRect();
      const stackBox = stack?.getBoundingClientRect();
      if (!heroBox.width || !heroBox.height) return;
      if (stackBox?.height) {
        hero.style.setProperty("--portrait-max-h", `${Math.round(stackBox.height)}px`);
      }
      const x = ((photoBox.left + photoBox.width / 2 - heroBox.left) / heroBox.width) * 100;
      const y = ((photoBox.top + photoBox.height / 2 - heroBox.top) / heroBox.height) * 100;
      const photoBottom = Math.max(0, heroBox.bottom - photoBox.bottom);
      hero.style.setProperty("--x", `${x}%`);
      hero.style.setProperty("--y", `${y}%`);
      hero.style.setProperty("--photo-bottom", `${photoBottom}px`);
    }

    place();
    const observer = new ResizeObserver(place);
    observer.observe(hero);
    const photo = hero.querySelector<HTMLImageElement>("[data-portrait]");
    const stack = hero.querySelector<HTMLElement>("[data-hero-stack]");
    if (photo) observer.observe(photo);
    if (stack) observer.observe(stack);
    window.addEventListener("resize", place);
    photo?.addEventListener("load", place);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", place);
      photo?.removeEventListener("load", place);
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      <main className="pb-16">
        <section id="top" ref={heroRef} className="gta-hero relative mb-8 overflow-hidden pt-24 sm:pt-28">
          <div aria-hidden className="sunset-reveal pointer-events-none absolute inset-x-0 top-0 z-0">
            <img src="/vice-sunset.jpg" alt="" className="h-full w-full object-cover object-bottom" />
          </div>
          <div className="relative z-10 mx-auto grid max-w-6xl items-end gap-8 px-4 sm:px-5 lg:grid-cols-[minmax(0,1fr)_minmax(240px,36%)] lg:gap-10 xl:gap-12">
            <div data-hero-stack className="relative z-10 flex min-h-0 min-w-0 flex-col gap-6">
              <div className="hero-copy w-full lg:max-w-xl">
                <h1 className="font-[family-name:var(--font-display)] text-5xl leading-[0.95] font-medium tracking-tight lg:text-7xl">
                  Diego Yodico
                </h1>
                <RoleTypewriter />
                <p className="text-[15px] leading-relaxed">
                  Building practical digital solutions through software development, system integration, and technology.
                </p>
              </div>
              <div className="hero-actions grid w-full grid-cols-2 items-stretch gap-3 lg:max-w-xl">
                <Link href="/portfolio" className="group flex h-12 items-center justify-between gap-2 border border-foreground bg-foreground px-3 text-xs font-medium whitespace-nowrap text-background active:translate-y-0.5 lg:h-[52px] lg:px-5 lg:text-sm">
                  <span>View Portfolio</span>
                  <span className="shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true">↗</span>
                </Link>
                <Link href="/contact" className="group flex h-12 items-center justify-between gap-2 border border-zinc-300 bg-background px-3 text-xs font-medium whitespace-nowrap text-foreground active:translate-y-0.5 lg:h-[52px] lg:px-5 lg:text-sm dark:border-zinc-700">
                  <span>Contact Me</span>
                  <span className="shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true">↗</span>
                </Link>
              </div>
              <VisitStats />
            </div>
            <Portrait />
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-4 sm:px-5">
        <div className="relative z-20 border-y border-zinc-200 bg-background dark:border-zinc-800">
          <StackSlider />
        </div>

        <section id="intro" className="scroll-mt-20 py-16">
          <SectionHeading title="Intro" href="/about" action="About me ↗" />
          <div className="grid gap-6 md:grid-cols-[180px_1fr] md:gap-12">
            <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-zinc-400 uppercase">Quick introduction</p>
            <div className="max-w-3xl space-y-4 text-[15px] leading-relaxed text-zinc-500">
              <p>
                I build software solutions that help businesses streamline operations, manage resources, and improve everyday workflows. My experience includes developing custom eCommerce platforms, business management systems, and applications across web, desktop, and mobile environments.
              </p>
              <p>
                Beyond software development, I work with system integrations, database management, and IT infrastructure, bringing together software engineering and practical technical solutions.
              </p>
            </div>
          </div>
        </section>

        <section id="services" className="scroll-mt-20 border-t border-zinc-200 py-16 dark:border-zinc-800">
          <SectionHeading title="What I do" href="/about#experience" action="Experience ↗" />
          <ServiceDeck />
        </section>

        <section id="cta" className="scroll-mt-20 border-t border-zinc-200 py-16 dark:border-zinc-800">
          <SectionHeading title="Next" href="/contact" action="Contact me ↗" />
          <NextBeat />
        </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}

const roleText = "Software Developer\nTechnical Consultant";

function RoleTypewriter() {
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<"type" | "hold" | "delete">("type");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(roleText);
      return;
    }

    let delay = 72;
    if (phase === "hold") delay = 1600;
    else if (phase === "delete") delay = 32;
    else if (text === "Software Developer") delay = 420;
    else if (text === "Software Developer\n") delay = 160;

    const timer = window.setTimeout(() => {
      if (phase === "type") {
        if (text === roleText) setPhase("hold");
        else setText(roleText.slice(0, text.length + 1));
      } else if (phase === "hold") {
        setPhase("delete");
      } else if (text.length === 0) {
        setPhase("type");
      } else {
        setText(text.slice(0, -1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [text, phase]);

  const lines = text.split("\n");

  return (
    <p className="mt-1 max-w-full text-xl leading-tight font-medium lg:text-3xl" aria-label="Software Developer and Technical Consultant">
      <span className="block h-[1.25em] overflow-hidden">
        {lines[0]}
        {lines.length === 1 && <span className="role-caret">|</span>}
      </span>
      <span className="block h-[1.25em] overflow-hidden text-base lg:text-xl">
        {lines[1] ?? ""}
        {lines.length > 1 && <span className="role-caret">|</span>}
      </span>
    </p>
  );
}

function SectionHeading({ title, href, action, className = "" }: { title: string; href: string; action: string; className?: string }) {
  return (
    <div className={`flex flex-wrap items-end justify-between gap-x-4 gap-y-2 border-b border-zinc-200 pb-3 sm:pb-4 dark:border-zinc-800 ${className || "mb-6 sm:mb-8"}`}>
      <h2 className="text-xl font-medium tracking-tight text-foreground sm:text-2xl md:text-3xl">
        {title}
      </h2>
      <a href={href} className="font-mono text-[10px] font-medium tracking-[0.12em] text-zinc-400 uppercase hover:text-foreground sm:text-[11px] sm:tracking-[0.16em]">
        {action}
      </a>
    </div>
  );
}
