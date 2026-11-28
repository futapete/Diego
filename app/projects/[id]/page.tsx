import Link from "next/link";
import { Navigation } from "../../components/Navigation";
import { Footer } from "../../components/Footer";
import { ProjectGallery } from "../../components/ProjectGallery";
import { projects } from "../../data/projects";
import { notFound } from "next/navigation";

interface ProjectPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { id } = await params;
  const project = projects.find((p) => p.id === Number(id));

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="mx-auto max-w-6xl px-4 pt-20 pb-16 sm:px-5">
        <Link href="/portfolio" className="font-mono text-[11px] font-medium tracking-[0.16em] text-zinc-400 uppercase hover:text-foreground">
          Portfolio ↗
        </Link>
        <p className="mt-6 font-mono text-[11px] font-medium tracking-[0.16em] text-zinc-400 uppercase">
          {project.category}
          {project.status ? ` · ${project.status}` : ""}
        </p>
        <h1 className="mt-3 max-w-4xl text-3xl font-medium tracking-tight sm:text-5xl md:text-6xl">{project.title}</h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-zinc-500">{project.description}</p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          {project.link && (
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-6 bg-foreground px-5 py-4 text-sm font-medium text-background sm:w-auto">
              <span>
                <span className="block">Visit live site</span>
                <span className="mt-1 block font-mono text-[11px] font-normal tracking-normal text-background/70">{project.link.replace(/^https?:\/\//, "")}</span>
              </span>
              <span aria-hidden="true">↗</span>
            </a>
          )}
          <Link href="/contact" className="flex items-center justify-between border border-zinc-300 px-5 py-4 text-sm font-medium dark:border-zinc-700 sm:w-auto sm:gap-8">
            Start a project like this
            <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="border border-zinc-200 px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.12em] text-zinc-500 uppercase dark:border-zinc-700">
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-8 overflow-hidden border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
          <img
            src={project.image}
            alt={project.title}
            className={`w-full object-center ${project.category.toLowerCase().includes("desktop") ? "aspect-[16/10] object-contain" : "aspect-[2/1] object-cover"}`}
          />
        </div>

        <section className="mt-12 border-t border-zinc-200 pt-8 dark:border-zinc-800">
          <h2 className="text-2xl font-medium">Overview</h2>
          <p className="mt-4 max-w-3xl text-[15px] leading-relaxed whitespace-pre-line text-zinc-500">{project.details}</p>
        </section>

        {project.screenshots && project.screenshots.length > 0 && (
          <section className="mt-12 border-t border-zinc-200 pt-8 dark:border-zinc-800">
            <ProjectGallery shots={project.screenshots} title={project.title} surface={project.category.toLowerCase().includes("desktop") ? "desktop" : "web"} />
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
