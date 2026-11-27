"use client";

import { FormEvent, useState } from "react";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";

const channels = [
  {
    label: "Gmail",
    hint: "Send an email",
    href: "mailto:diegleo09@gmail.com",
    src: "https://cdn.simpleicons.org/gmail/EA4335",
    external: false,
  },
  {
    label: "WhatsApp",
    hint: "Message directly",
    href: "https://wa.me/639771559576",
    src: "https://cdn.simpleicons.org/whatsapp/25D366",
    external: true,
  },
  {
    label: "Messenger",
    hint: "Chat on Facebook",
    href: "https://m.me/diegleoyodico",
    src: "https://cdn.simpleicons.org/messenger/00B2FF",
    external: true,
  },
  {
    label: "LinkedIn",
    hint: "Professional profile",
    href: "https://www.linkedin.com/in/diego-leo-yodico-80b763323/",
    src: "https://cdn.jsdelivr.net/npm/simple-icons@11.15.0/icons/linkedin.svg",
    external: true,
    invert: true,
  },
];

const accessKey = "22b01f0a-dce9-4c1d-86b9-46236b2b6d94";

export default function ContactPage() {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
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
          subject: "Portfolio note",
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
        <p className="text-[11px] font-medium tracking-[0.16em] text-zinc-400 uppercase">Contact Me</p>
        <h1 className="mt-3 max-w-3xl font-[family-name:var(--font-pixel)] text-3xl tracking-tight sm:text-5xl md:text-6xl">
          Let&apos;s build.
        </h1>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-zinc-500">
          Open to software projects and technical consulting. Write here, or reach me on the channel you already use.
        </p>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <form onSubmit={onSubmit} className="border border-zinc-200 p-5 sm:p-8 dark:border-zinc-800">
            <p className="font-[family-name:var(--font-pixel)] text-3xl text-zinc-300">01</p>
            <h2 className="mt-3 font-[family-name:var(--font-pixel)] text-2xl">Send a note</h2>
            <div className="mt-8 space-y-5">
              <label className="block text-sm">
                <span className="text-[11px] font-medium tracking-[0.16em] text-zinc-400 uppercase">Name</span>
                <input name="name" required className="mt-2 w-full border border-zinc-200 bg-background px-3 py-3 outline-none focus:border-foreground dark:border-zinc-800" />
              </label>
              <label className="block text-sm">
                <span className="text-[11px] font-medium tracking-[0.16em] text-zinc-400 uppercase">Email</span>
                <input name="email" type="email" required className="mt-2 w-full border border-zinc-200 bg-background px-3 py-3 outline-none focus:border-foreground dark:border-zinc-800" />
              </label>
              <label className="block text-sm">
                <span className="text-[11px] font-medium tracking-[0.16em] text-zinc-400 uppercase">Message</span>
                <textarea name="message" required rows={6} className="mt-2 w-full border border-zinc-200 bg-background px-3 py-3 outline-none focus:border-foreground dark:border-zinc-800" />
              </label>
            </div>
            <button type="submit" disabled={sending} className="group mt-6 flex w-full items-center justify-between bg-foreground px-5 py-4 text-sm font-medium text-background active:translate-y-0.5 disabled:opacity-60 sm:w-auto sm:gap-8">
              {sending ? "Sending" : "Send message"}
              <span className="transition-transform group-hover:translate-x-1 group-active:translate-x-1" aria-hidden="true">↗</span>
            </button>
            {sent && <p className="mt-4 text-sm text-zinc-500">Your note was emailed. It will show up in my inbox.</p>}
            {failed && <p className="mt-4 text-sm text-zinc-500">The note could not be emailed. Please use WhatsApp or Messenger instead.</p>}
          </form>

          <section>
            <p className="font-[family-name:var(--font-pixel)] text-3xl text-zinc-300">02</p>
            <h2 className="mt-3 font-[family-name:var(--font-pixel)] text-2xl">Reach me directly</h2>
            <div className="dot-field mt-8 grid grid-cols-2 gap-3">
              {channels.map((channel, index) => (
                <a
                  key={channel.label}
                  href={channel.href}
                  {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  aria-label={channel.label}
                  className="group flex min-h-36 flex-col justify-between border border-zinc-200 bg-background p-4 transition active:scale-[0.98] hover:border-foreground dark:border-zinc-800"
                >
                  <span className="flex items-start justify-between">
                    <img src={channel.src} alt="" className={`h-7 w-7 ${channel.invert ? "dark:invert" : ""}`} />
                    <span className="text-[11px] tracking-[0.16em] text-zinc-400">0{index + 1}</span>
                  </span>
                  <span>
                    <span className="block font-medium">{channel.label}</span>
                    <span className="mt-1 flex items-center justify-between text-[11px] tracking-[0.12em] text-zinc-400 uppercase">
                      {channel.hint}
                      <span className="transition-transform group-hover:translate-x-0.5" aria-hidden="true">↗</span>
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
