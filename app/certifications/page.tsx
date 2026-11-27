import type { Metadata } from "next";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { Certifications } from "../components/Certifications";
import { certificationGroups, certifications } from "../data/certifications";

export const metadata: Metadata = {
  title: "Certifications — Diego Leo Yodico",
  description: "Networking, security, surveillance, and programming certifications.",
};

export default function CertificationsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="mx-auto max-w-6xl px-4 pt-20 pb-16 sm:px-5">
        <p className="text-[11px] font-medium tracking-[0.16em] text-zinc-400 uppercase">Certifications & Training</p>
        <h1 className="mt-3 max-w-3xl font-[family-name:var(--font-pixel)] text-3xl tracking-tight sm:text-5xl md:text-6xl">Credentials by discipline.</h1>
        <div className="mt-12 space-y-16">
          {certificationGroups.map((group) => (
            <section key={group.id} id={group.id} className="scroll-mt-24">
              <h2 className="font-[family-name:var(--font-pixel)] text-2xl tracking-tight sm:text-3xl">{group.title}</h2>
              <p className="mt-2 max-w-2xl text-sm text-zinc-500">{group.summary}</p>
              <div className="mt-6">
                <Certifications certs={certifications.filter((cert) => cert.category === group.id)} />
              </div>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
