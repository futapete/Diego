import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { projects } from "../../data/projects";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "cn";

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

  const currentProject = project;

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-blue-100 dark:selection:bg-blue-900">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-zinc-200/50 dark:border-zinc-800/50">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center">
          <Link href="/#projects" className={cn(buttonVariants({ variant: "ghost" }), "group")}>
            <ArrowLeft className="transition-transform group-hover:-translate-x-1" />
            Back to Projects
          </Link>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 pt-20 pb-12 animate-fade-in-up">
        <div className="grid lg:grid-cols-[1fr,400px] gap-8 lg:gap-16">
          {/* Main Content */}
          <div className="space-y-12">
            <div className="space-y-6">
              <div className="flex items-center gap-3 text-sm font-medium text-blue-600 dark:text-blue-400">
                <Badge variant="secondary">{currentProject.category}</Badge>
                {currentProject.status && <Badge>{currentProject.status}</Badge>}
              </div>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-balance">{currentProject.title}</h1>
              <p className="text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed text-balance">
                {currentProject.description}
              </p>
            </div>

            <div className="relative aspect-[2/1] w-full overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-100 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
               <img
                 src={currentProject.image}
                 alt={currentProject.title}
                 className="absolute inset-0 h-full w-full object-cover object-center"
               />
            </div>

            <div className="prose prose-zinc dark:prose-invert max-w-none">
              <h2 className="text-2xl font-bold mb-4">Overview</h2>
              <p className="text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed whitespace-pre-line">
                {currentProject.details}
              </p>
            </div>

            {currentProject.screenshots && currentProject.screenshots.length > 0 && (
              <ProjectGallery shots={currentProject.screenshots} title={currentProject.title} />
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:border-l lg:border-zinc-200 lg:dark:border-zinc-800 lg:pl-12">
            <div className="sticky top-24 space-y-10">
              <div>
                <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">Technologies</h3>
                <div className="flex flex-wrap gap-2">
                  {currentProject.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="h-auto px-3 py-1.5">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">Links</h3>
                {currentProject.link || currentProject.github ? (
                  <div className="flex flex-col gap-3">
                    {currentProject.link && (
                      <a
                        href={currentProject.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(buttonVariants(), "group/button h-12 w-full justify-between rounded-xl px-4")}
                      >
                        <span className="flex items-center gap-2">
                          <ExternalLink />
                          Visit Live Site
                        </span>
                        <ArrowRight className="opacity-0 -translate-x-2 transition-all group-hover/button:translate-x-0 group-hover/button:opacity-100" />
                      </a>
                    )}
                    {currentProject.github && (
                      <a
                        href={currentProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(buttonVariants({ variant: "outline" }), "h-12 w-full justify-start rounded-xl px-4")}
                      >
                        <GitHubIcon className="h-[18px] w-[18px]" />
                        Source Code
                      </a>
                    )}
                  </div>
                ) : (
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    Demo links and source access are available on request.
                  </p>
                )}
              </div>
              
              <Card>
                <CardHeader>
                  <CardTitle>Need a project like this?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    I can help you build similar high-quality applications.
                  </p>
                  <Link href="/#contact" className={cn(buttonVariants({ variant: "link" }), "h-auto px-0")}>
                    Contact me
                    <ArrowRight />
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

// Helper component for the arrow icon since we can't import it from lucide-react in the same file if we didn't add it to the import list
function ProjectGallery({ shots, title }: { shots: string[]; title: string }) {
  const mobile = shots.filter((shot) => shot.includes("/mobile-"));
  const web = shots.filter((shot) => !shot.includes("/mobile-"));

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold">Project Gallery</h2>
      {web.length > 0 && (
        <div className="grid gap-6 sm:grid-cols-2">
          {web.map((shot) => (
            <div key={shot} className="relative aspect-[2/1] overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <img src={shot} alt={`${title} web screenshot`} className="absolute inset-0 h-full w-full object-cover object-center" />
            </div>
          ))}
        </div>
      )}
      {mobile.length > 0 && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {mobile.map((shot) => (
            <div key={shot} className="relative aspect-[9/20] overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <img src={shot} alt={`${title} mobile screenshot`} className="absolute inset-0 h-full w-full object-cover object-center" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.866-.013-1.699-2.782.605-3.369-1.344-3.369-1.344-.455-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.004.07 1.532 1.032 1.532 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.03-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.748-1.027 2.748-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.31.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.481A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}
