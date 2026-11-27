import type { Metadata } from "next";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { ProjectDeck } from "../components/ProjectDeck";

export const metadata: Metadata = {
  title: "Portfolio — Diego Leo Yodico",
  description: "Projects, applications, systems, and technical implementations.",
};

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="mx-auto max-w-6xl px-4 pt-20 pb-16 sm:px-5">
        <p className="text-[11px] font-medium tracking-[0.16em] text-zinc-400 uppercase">Portfolio</p>
        <h1 className="mt-3 max-w-3xl font-[family-name:var(--font-pixel)] text-3xl tracking-tight sm:text-5xl md:text-6xl">Selected work.</h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-zinc-500">
          Ecommerce storefronts, a web and mobile task app, and a desktop business suite. Open a project for the gallery and notes.
        </p>
        <div className="mt-12">
          <ProjectDeck />
        </div>
      </main>
      <Footer />
    </div>
  );
}
