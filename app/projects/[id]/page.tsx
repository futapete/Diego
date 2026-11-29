import { Navigation } from "../../components/Navigation";
import { Footer } from "../../components/Footer";
import { Breadcrumb } from "../../components/Breadcrumb";
import { RepoView } from "../../components/RepoView";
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
        <Breadcrumb items={[{ href: "/portfolio", label: "Portfolio" }, { label: project.title }]} />
        <RepoView project={project} />
      </main>
      <Footer />
    </div>
  );
}
