import type { Metadata } from "next";
import { Breadcrumb } from "../components/Breadcrumb";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { ProjectDeck } from "../components/ProjectDeck";
import { projects } from "../data/projects";
import { getProjectViews } from "../lib/web-analytics";

export const metadata: Metadata = {
  title: "Portfolio — Diego Leo Yodico",
  description: "Projects, applications, systems, and technical implementations.",
};

export default async function PortfolioPage() {
  const views = await getProjectViews(projects.map((project) => `/projects/${project.id}`));

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="mx-auto max-w-6xl px-4 pt-20 pb-16 sm:px-5">
        <Breadcrumb items={[{ label: "Portfolio" }]} />
        <h1 className="mt-3 max-w-3xl text-3xl font-medium tracking-tight sm:text-5xl md:text-6xl">Selected work.</h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-zinc-500">
          Ecommerce storefronts, a web and mobile task app, and a desktop business suite. Open a project for the gallery, the problem it solves, and a code snippet.
        </p>
        <div className="mt-12">
          <ProjectDeck views={views} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
