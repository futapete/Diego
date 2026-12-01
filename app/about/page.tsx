import type { Metadata } from "next";
import Link from "next/link";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { Breadcrumb } from "../components/Breadcrumb";
import { CareerTimeline } from "../components/CareerTimeline";
import { SkillBoard } from "../components/SkillBoard";
import { ProfileBeat } from "../components/ProfileBeat";
import { education, experience } from "../data/cv";

export const metadata: Metadata = {
  title: "About Me — Diego Leo Yodico",
  description: "Professional profile, technical skills, work experience, and education.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="mx-auto max-w-6xl px-4 pt-20 pb-16 sm:px-5">
        <Breadcrumb items={[{ label: "About Me" }]} />
        <h1 className="mt-3 max-w-3xl text-3xl font-medium tracking-tight sm:text-4xl md:text-6xl">Building digital solutions.</h1>

        <section id="profile" className="scroll-mt-24 border-t border-zinc-200 py-12 dark:border-zinc-800">
          <h2 className="text-2xl font-medium">Profile</h2>
          <ProfileBeat />
        </section>

        <section id="skills" className="scroll-mt-24 border-t border-zinc-200 py-12 dark:border-zinc-800">
          <h2 className="text-2xl font-medium">Technical Skills</h2>
          <SkillBoard />
        </section>

        <section id="experience" className="scroll-mt-24 border-t border-zinc-200 py-12 dark:border-zinc-800">
          <h2 className="text-2xl font-medium">Work Experience</h2>
          <CareerTimeline items={experience} collapsible />
        </section>

        <section id="education" className="scroll-mt-24 border-t border-zinc-200 py-12 dark:border-zinc-800">
          <h2 className="text-2xl font-medium">Education</h2>
          <CareerTimeline items={education} />
        </section>

        <section className="border-t border-zinc-200 py-12 dark:border-zinc-800">
          <h2 className="text-2xl font-medium">Certifications & Training</h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-zinc-500">
            Programming, networking, and security and surveillance.
          </p>
          <Link href="/certifications" className="mt-4 inline-flex text-sm font-medium tracking-[0.12em] uppercase hover:underline">
            View certifications ↗
          </Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}
