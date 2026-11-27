"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Navigation } from "./components/Navigation";
import { Footer } from "./components/Footer";
import { Portrait } from "./components/OwlIllustration";
import { StackSlider, techCount } from "./components/StackSlider";
import { FeaturedDeck, NextBeat, ServiceDeck } from "./components/HomeBeats";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      <main className="mx-auto max-w-6xl px-4 pt-16 pb-16 sm:px-5">
        <section id="top" className="relative py-10 md:py-14">
          <div className="relative grid items-center gap-10 md:grid-cols-[1fr_320px] md:gap-14">
            <div className="space-y-6">
              <div>
                <h1 className="font-[family-name:var(--font-pixel)] text-5xl leading-none font-medium tracking-tight md:text-7xl">
                  Diego
                </h1>
                <RoleTypewriter />
              </div>
              <p className="max-w-xl text-[15px] leading-relaxed text-zinc-500">
                Building practical digital solutions through software development, system integration, and technology.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href="/portfolio" className="group flex items-center justify-between gap-8 bg-foreground px-5 py-4 text-sm font-medium text-background active:translate-y-0.5">
                  View Portfolio
                  <span className="transition-transform group-hover:translate-x-0.5" aria-hidden="true">↗</span>
                </Link>
                <Link href="/contact" className="group flex items-center justify-between gap-8 border border-zinc-300 px-5 py-4 text-sm font-medium active:translate-y-0.5 dark:border-zinc-700">
                  Contact Me
                  <span className="transition-transform group-hover:translate-x-0.5" aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>
            <Portrait />
          </div>
        </section>

        <section id="intro" className="scroll-mt-20 border-t border-zinc-200 py-16 dark:border-zinc-800">
          <SectionHeading index="01" title="intro" href="/about" action="About me ↗" />
          <div className="grid gap-6 md:grid-cols-[180px_1fr] md:gap-12">
            <p className="text-[11px] font-medium tracking-[0.16em] text-zinc-400 uppercase">Quick introduction</p>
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
          <SectionHeading index="02" title="what I do" href="/about#experience" action="Experience ↗" />
          <ServiceDeck />
        </section>

        <section id="projects" className="scroll-mt-20 border-t border-zinc-200 py-16 dark:border-zinc-800">
          <SectionHeading index="03" title="featured" href="/portfolio" action="Full portfolio ↗" />
          <FeaturedDeck />
        </section>

        <section id="stack" className="scroll-mt-20 border-t border-zinc-200 py-16 dark:border-zinc-800">
          <SectionHeading index="04" title="stack" href="/about#skills" action={`${techCount} tools`} />
          <StackSlider />
        </section>

        <section id="cta" className="scroll-mt-20 border-t border-zinc-200 py-16 dark:border-zinc-800">
          <SectionHeading index="05" title="next" href="/contact" action="Contact me ↗" />
          <NextBeat />
        </section>
      </main>
      <Footer />
    </div>
  );
}

const primaryRole = "Software Developer";
const secondaryRole = "Technical Consultant";

function RoleTypewriter() {
  const [primary, setPrimary] = useState("");
  const [secondary, setSecondary] = useState("");
  const [phase, setPhase] = useState<"type-primary" | "type-secondary" | "delete-secondary" | "delete-primary">("type-primary");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPrimary(primaryRole);
      setSecondary(secondaryRole);
      return;
    }

    const holding =
      (phase === "type-primary" && primary === primaryRole) ||
      (phase === "type-secondary" && secondary === secondaryRole);
    const deleting = phase === "delete-secondary" || phase === "delete-primary";
    const delay = holding ? (phase === "type-secondary" ? 1400 : 350) : deleting ? 36 : 78;

    const timer = window.setTimeout(() => {
      if (phase === "type-primary") {
        if (primary === primaryRole) setPhase("type-secondary");
        else setPrimary(primaryRole.slice(0, primary.length + 1));
      } else if (phase === "type-secondary") {
        if (secondary === secondaryRole) setPhase("delete-secondary");
        else setSecondary(secondaryRole.slice(0, secondary.length + 1));
      } else if (phase === "delete-secondary") {
        if (secondary.length === 0) setPhase("delete-primary");
        else setSecondary(secondary.slice(0, -1));
      } else if (primary.length === 0) {
        setPhase("type-primary");
      } else {
        setPrimary(primary.slice(0, -1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [primary, secondary, phase]);

  const caretOnPrimary = phase === "type-primary" || phase === "delete-primary";

  return (
    <div className="mt-3 max-w-xl" aria-label="Software Developer and Technical Consultant">
      <p className="min-h-[1.2em] font-[family-name:var(--font-pixel)] text-xl leading-tight sm:text-2xl md:text-3xl">
        {primary}
        {caretOnPrimary && <span className="role-caret">|</span>}
      </p>
      <p className="min-h-[1.2em] font-[family-name:var(--font-pixel)] text-base leading-tight text-zinc-500 sm:text-lg md:text-xl">
        {secondary}
        {!caretOnPrimary && <span className="role-caret">|</span>}
      </p>
    </div>
  );
}

function SectionHeading({ index, title, href, action, className = "" }: { index: string; title: string; href: string; action: string; className?: string }) {
  return (
    <div className={`flex flex-wrap items-end justify-between gap-x-4 gap-y-2 border-b border-zinc-200 pb-3 sm:pb-4 dark:border-zinc-800 ${className || "mb-6 sm:mb-8"}`}>
      <h2 className="font-[family-name:var(--font-pixel)] text-xl tracking-tight text-zinc-500 sm:text-2xl md:text-3xl">
        <span className="text-zinc-400">{index}</span>
        <span className="mx-2">—</span>
        <span className="text-foreground">{title}</span>
      </h2>
      <a href={href} className="text-[10px] font-medium tracking-[0.12em] text-zinc-400 uppercase hover:text-foreground sm:text-[11px] sm:tracking-[0.16em]">
        {action}
      </a>
    </div>
  );
}
