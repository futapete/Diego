"use client";

import { FormEvent, useState } from "react";
import { Breadcrumb } from "../components/Breadcrumb";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";

const channels = [
  {
    label: "Gmail",
    handle: "diegleo09@gmail.com",
    href: "mailto:diegleo09@gmail.com",
    src: "https://cdn.simpleicons.org/gmail/EA4335",
    external: false,
  },
  {
    label: "WhatsApp",
    handle: "+63 977 155 9576",
    href: "https://wa.me/639771559576",
    src: "https://cdn.simpleicons.org/whatsapp/25D366",
    external: true,
  },
  {
    label: "Messenger",
    handle: "m.me/diegleoyodico",
    href: "https://m.me/diegleoyodico",
    src: "https://cdn.simpleicons.org/messenger/00B2FF",
    external: true,
  },
  {
    label: "LinkedIn",
    handle: "/in/diego-leo-yodico",
    href: "https://www.linkedin.com/in/diego-leo-yodico-80b763323/",
    src: "https://cdn.jsdelivr.net/npm/simple-icons@11.15.0/icons/linkedin.svg",
    external: true,
  },
];

const help = ["Web apps", "System integration", "Technical consulting"];
const projectTypes = ["Web app", "Integration", "Consulting", "Other"];
const accessKey = "22b01f0a-dce9-4c1d-86b9-46236b2b6d94";
const field = "mt-2 w-full border border-zinc-200 bg-background px-3 py-3 outline-none focus:border-black focus:outline-2 focus:outline-black dark:border-zinc-800 dark:focus:border-white dark:focus:outline-white";

export default function ContactPage() {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (String(data.get("company") || "").trim()) {
      form.reset();
      setSent(true);
      return;
    }
    const project = String(data.get("project") || "");
    if (!project) {
      setFailed(true);
      setSending(false);
      return;
    }
    setSending(true);
    setSent(false);
    setFailed(false);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          name: String(data.get("name") || ""),
          email: String(data.get("email") || ""),
          message: String(data.get("message") || ""),
          subject: `Portfolio · ${project}`,
          project,
          botcheck: data.get("botcheck") ? "true" : "",
        }),
      });
      const result = await response.json();
      if (!result.success) {
        setFailed(true);
        return;
      }
      form.reset();
      setSent(true);
    } catch {
      setFailed(true);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="mx-auto max-w-6xl px-4 pt-20 pb-16 sm:px-5">
        <Breadcrumb items={[{ label: "Contact Me" }]} />
        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <h1 className="max-w-3xl text-3xl font-medium tracking-tight sm:text-5xl md:text-6xl">Let&apos;s build.</h1>
          <a href="/cv" className="inline-flex items-center gap-2 border border-foreground px-4 py-2 text-sm font-medium hover:bg-foreground hover:text-background">
            Download CV <span aria-hidden="true">↗</span>
          </a>
        </div>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-zinc-500">
          Open to software projects and technical consulting. Write here, or reach me on the channel you already use.
        </p>

        <div className="mt-12 grid items-start gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <p className="font-mono text-3xl text-zinc-300">01</p>
            <h2 className="mt-3 text-2xl font-medium">Send a note</h2>
          <form onSubmit={onSubmit} className="relative mt-8 border border-zinc-200 p-5 sm:p-8 dark:border-zinc-800">
            <label className="absolute -left-[9999px]" aria-hidden="true">
              Company
              <input name="company" tabIndex={-1} autoComplete="off" />
            </label>
            <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} aria-hidden="true" />
            <div className="space-y-5">
              <label className="block text-sm">
                <span className="text-[11px] font-medium tracking-[0.16em] text-zinc-400 uppercase">Name</span>
                <input name="name" required placeholder="Your name" className={field} />
              </label>
              <label className="block text-sm">
                <span className="text-[11px] font-medium tracking-[0.16em] text-zinc-400 uppercase">Email</span>
                <input name="email" type="email" required placeholder="you@email.com" className={field} />
              </label>
              <label className="block text-sm">
                <span className="text-[11px] font-medium tracking-[0.16em] text-zinc-400 uppercase">Project type</span>
                <select name="project" required defaultValue="" className={field}>
                  <option value="">Select project type</option>
                  {projectTypes.map((type) => (
                    <option key={type}>{type}</option>
                  ))}
                </select>
              </label>
              <label className="block text-sm">
                <span className="text-[11px] font-medium tracking-[0.16em] text-zinc-400 uppercase">Message</span>
                <textarea name="message" required rows={4} placeholder="Tell me about your project…" className={field} />
              </label>
            </div>
            <button type="submit" disabled={sending} className="group mt-6 flex w-full items-center justify-between bg-foreground px-5 py-4 text-sm font-medium text-background active:translate-y-0.5 disabled:opacity-60 sm:w-auto sm:gap-8">
              {sending ? "Sending" : "Send message"}
              <span className="transition-transform group-hover:translate-x-1 group-active:translate-x-1" aria-hidden="true">↗</span>
            </button>
            <p className="mt-3 text-sm text-zinc-500">Usually replies within a day.</p>
            {sent && <p role="status" className="mt-3 border border-foreground px-3 py-2 text-sm">Message sent. I&apos;ll reply within a day.</p>}
            {failed && <p role="alert" className="mt-3 border border-zinc-400 px-3 py-2 text-sm">The message did not send. Use email or WhatsApp instead.</p>}
          </form>
          </div>

          <section>
            <p className="font-mono text-3xl text-zinc-300">02</p>
            <h2 className="mt-3 text-2xl font-medium">Reach me directly</h2>
            <div className="mt-8 grid grid-cols-2 gap-3">
              {channels.map((channel, index) => (
                <div
                  key={channel.label}
                  className="group relative flex min-h-36 flex-col justify-between border border-zinc-200 bg-background p-4 transition hover:border-foreground hover:bg-foreground hover:text-background dark:border-zinc-800"
                >
                  <a
                    href={channel.href}
                    {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    aria-label={channel.label}
                    className="absolute inset-0"
                  />
                  <span className="pointer-events-none flex items-start justify-between">
                    <img src={channel.src} alt="" className="h-7 w-7 transition group-hover:brightness-0 group-hover:invert" />
                    <span className="font-mono text-sm text-zinc-500 group-hover:text-background/70">0{index + 1}</span>
                  </span>
                  <span className="pointer-events-none">
                    <span className="block font-medium">{channel.label}</span>
                    <span className="mt-1 flex items-center justify-between gap-2 text-sm text-zinc-800 group-hover:text-background/90">
                      <span className="min-w-0">{channel.handle}</span>
                      <span className="shrink-0" aria-hidden="true">↗</span>
                    </span>
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-3 border border-zinc-200 p-4 dark:border-zinc-800">
              <div className="flex items-start justify-between gap-3">
                <p className="flex items-center gap-2 text-sm">
                  <span className="size-2 rounded-full bg-emerald-500" aria-hidden="true" />
                  Open for projects
                </p>
                <span className="font-mono text-sm text-zinc-300">03</span>
              </div>
              <p className="mt-3 font-mono text-xs tracking-[0.08em] text-zinc-600 dark:text-zinc-300">Based in Ilocos, PH · GMT+8</p>
              <p className="mt-2 font-mono text-xs tracking-[0.08em] text-zinc-600 dark:text-zinc-300">Fastest reply: WhatsApp</p>
              <p className="mt-4 text-[11px] font-medium tracking-[0.16em] text-zinc-500 uppercase">What I can help with</p>
              <p className="mt-2 flex flex-wrap gap-2">
                {help.map((item) => (
                  <span key={item} className="border border-zinc-200 px-2 py-1 font-mono text-[10px] tracking-[0.12em] text-zinc-600 uppercase dark:border-zinc-700 dark:text-zinc-300">
                    {item}
                  </span>
                ))}
              </p>
              <p className="mt-4 border-t border-zinc-200 pt-4 text-sm text-zinc-600 dark:border-zinc-800 dark:text-zinc-300">
                Prefer a call? Message me on WhatsApp and we&apos;ll set a time.
              </p>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
