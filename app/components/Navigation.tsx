"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";

const links = [
  { href: "/", label: "Home", id: "home" },
  { href: "/about", label: "About Me", id: "about" },
  { href: "/portfolio", label: "Portfolio", id: "portfolio" },
  { href: "/contact", label: "Contact Me", id: "contact" },
];

const aboutLinks = [
  { href: "/about#profile", label: "Profile" },
  { href: "/about#skills", label: "Technical Skills" },
  { href: "/about#experience", label: "Work Experience" },
  { href: "/about#education", label: "Education" },
  { href: "/certifications", label: "Certifications & Training" },
];

const navLinks = links.filter((link) => link.id !== "contact");
const contactLink = links.find((link) => link.id === "contact")!;

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href === "/portfolio") return pathname === "/portfolio" || pathname.startsWith("/projects");
  if (href === "/about") return pathname === "/about" || pathname === "/certifications";
  return pathname === href;
}

function NavTextLink({
  href,
  label,
  active,
  children,
  className,
  hasPopup,
}: {
  href: string;
  label: string;
  active: boolean;
  children?: ReactNode;
  className?: string;
  hasPopup?: boolean;
}) {
  return (
    <Link
      href={href}
      aria-haspopup={hasPopup ? true : undefined}
      aria-current={active ? "page" : undefined}
      className={`group/link relative inline-flex h-full items-center py-1 text-[13px] transition-colors hover:text-foreground ${active ? "text-foreground" : "text-zinc-700 dark:text-zinc-400"} ${className ?? ""}`}
    >
      <span className="relative">
        {label}
        <span
          aria-hidden
          className={`absolute -bottom-0.5 left-0 h-px w-full origin-left bg-foreground transition-transform duration-300 motion-reduce:transition-none ${active ? "scale-x-100" : "scale-x-0 group-hover/link:scale-x-100"}`}
        />
      </span>
      {children}
    </Link>
  );
}

function ContactCta({ active, onNavigate, className }: { active: boolean; onNavigate?: () => void; className?: string }) {
  return (
    <Link
      href={contactLink.href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={`inline-flex h-8 items-center gap-1 border px-2.5 text-[13px] whitespace-nowrap transition-colors motion-reduce:transition-none ${active ? "border-black bg-white text-black" : "border-foreground bg-foreground text-background"} ${className ?? ""}`}
    >
      {contactLink.label}
      <span aria-hidden="true">↗</span>
    </Link>
  );
}

export function Navigation() {
  const pathname = usePathname();
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 4);
      const max = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const y = window.scrollY;
      setProgress(max > 0 && y > 0 ? Math.min(1, y / max) : 0);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function toggleTheme() {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
    setDark(next);
  }

  const contactActive = isActive(pathname, contactLink.href);

  return (
    <nav
      className="fixed top-0 right-0 left-0 z-50 border-b border-zinc-200 bg-background/85 backdrop-blur-md dark:border-zinc-800 dark:bg-background/90"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-0 z-10 h-px origin-left bg-foreground"
        style={{ width: "100%", transform: `scaleX(${progress})` }}
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-5">
        <div
          className={`flex items-center justify-between gap-3 transition-[height] duration-300 motion-reduce:transition-none ${scrolled ? "h-14" : "h-16"}`}
        >
          <Link href="/" className="shrink-0 leading-none" aria-label="Diego Leo Yodico">
            <img src="/logo-on-light.png" alt="" className="block h-8 w-auto dark:hidden" />
            <img src="/logo-on-dark.png" alt="" className="hidden h-8 w-auto dark:block" />
          </Link>

          <div className="ml-auto flex items-center">
            <div className="hidden items-center gap-8 self-stretch font-sans md:flex">
            {navLinks.map((link) =>
              link.id === "about" ? (
                <div key={link.href} className="group relative self-stretch">
                  <NavTextLink href={link.href} label={link.label} active={isActive(pathname, link.href)} hasPopup />
                  <div className="invisible absolute top-full left-0 z-20 w-64 pt-2 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    <div className="rounded-xl border border-zinc-200 bg-background p-2 shadow-lg dark:border-zinc-800">
                      {aboutLinks.map((item) => (
                        <Link key={item.href} href={item.href} className="block rounded-lg px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-100 hover:text-foreground dark:text-zinc-400 dark:hover:bg-zinc-900">
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <NavTextLink key={link.href} href={link.href} label={link.label} active={isActive(pathname, link.href)} className="self-stretch" />
              ),
            )}
            <ContactCta active={contactActive} className="hidden md:inline-flex" />
            </div>

            <div className="ml-auto flex items-center md:ml-10 md:border-l md:border-zinc-300 md:pl-4 md:dark:border-zinc-700">
            <button
              type="button"
              className="inline-flex size-9 items-center justify-center rounded-full text-foreground hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground md:hidden dark:hover:bg-zinc-800"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-full text-foreground hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground dark:hover:bg-zinc-800"
            >
              {dark ? <Moon className="size-4" /> : <Sun className="size-4" />}
            </button>
            </div>
          </div>
        </div>

        <div
          aria-hidden={!open}
          className={`grid overflow-hidden border-t border-zinc-200 transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none md:hidden dark:border-zinc-800 ${open ? "grid-rows-[1fr] opacity-100" : "pointer-events-none grid-rows-[0fr] opacity-0"}`}
        >
          <div id="mobile-nav" className="min-h-0 font-sans">
            <div className="flex flex-col gap-1 py-3">
              {navLinks.map((link) => (
                <div key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(pathname, link.href) ? "page" : undefined}
                    className={`block rounded-lg px-2 py-3 text-base ${isActive(pathname, link.href) ? "font-medium text-foreground" : "text-zinc-700 dark:text-zinc-400"}`}
                  >
                    {link.label}
                  </Link>
                  {link.id === "about" && (
                    <div className="ml-3 flex flex-col border-l border-zinc-200 pl-3 dark:border-zinc-800">
                      {aboutLinks.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className="rounded-lg px-2 py-2.5 text-sm text-zinc-700 dark:text-zinc-400"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="mt-2 px-2">
                <ContactCta active={contactActive} onNavigate={() => setOpen(false)} className="w-full justify-center" />
              </div>
            </div>
          </div>
        </div>

      </div>
    </nav>
  );
}