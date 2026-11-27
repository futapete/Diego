import type { Metadata } from "next";
import Link from "next/link";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { SkillBoard } from "../components/SkillBoard";
import { ProfileBeat } from "../components/ProfileBeat";

export const metadata: Metadata = {
  title: "About Me — Diego Leo Yodico",
  description: "Professional profile, technical skills, work experience, and education.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="mx-auto max-w-6xl px-4 pt-20 pb-16 sm:px-5">
        <p className="text-[11px] font-medium tracking-[0.16em] text-zinc-400 uppercase">About Me</p>
        <h1 className="mt-3 max-w-3xl font-[family-name:var(--font-pixel)] text-3xl tracking-tight sm:text-4xl md:text-6xl">Background, skills, and training.</h1>

        <section id="profile" className="scroll-mt-24 border-t border-zinc-200 py-12 dark:border-zinc-800">
          <h2 className="font-[family-name:var(--font-pixel)] text-2xl">Professional Profile</h2>
          <ProfileBeat />
        </section>

        <section id="skills" className="scroll-mt-24 border-t border-zinc-200 py-12 dark:border-zinc-800">
          <h2 className="font-[family-name:var(--font-pixel)] text-2xl">Technical Skills</h2>
          <SkillBoard />
        </section>

        <section id="experience" className="scroll-mt-24 border-t border-zinc-200 py-12 dark:border-zinc-800">
          <h2 className="font-[family-name:var(--font-pixel)] text-2xl">Work Experience</h2>
          <div className="mt-8 max-w-3xl divide-y divide-zinc-200 dark:divide-zinc-800">
            <article className="pb-8">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-semibold">Web Developer</h3>
                <p className="text-[11px] tracking-[0.14em] text-zinc-400 uppercase">2025</p>
              </div>
              <p className="mt-1 text-sm text-zinc-500">Double K Computer Retail and Services</p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-500">
                Develop and maintain the company website, including the product catalog, search, customer accounts, and storefront pages used for retail and services.
              </p>
            </article>
            <article className="pt-8">
              <h3 className="font-semibold">Freelance Software Developer and Technical Consultant</h3>
              <p className="mt-1 text-sm text-zinc-500">Independent</p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-500">
                Take on independent projects for ecommerce platforms, admin tools, and desktop business systems. Work also covers network and systems support with Cisco, TP-Link Omada, Dahua, and VSOL fiber.
              </p>
            </article>
          </div>
        </section>

        <section id="education" className="scroll-mt-24 border-t border-zinc-200 py-12 dark:border-zinc-800">
          <h2 className="font-[family-name:var(--font-pixel)] text-2xl">Education</h2>
          <div className="mt-8 max-w-3xl">
            <h3 className="font-semibold">Bachelor of Science in Computer Science</h3>
            <p className="mt-1 text-sm text-zinc-500">AMA Computer College</p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-500">
              Formal training in software development, databases, and computer networks.
            </p>
          </div>
        </section>

        <section className="border-t border-zinc-200 py-12 dark:border-zinc-800">
          <h2 className="font-[family-name:var(--font-pixel)] text-2xl">Certifications & Training</h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-zinc-500">
            Credentials are grouped on a separate page by networking, security and surveillance, and programming.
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
