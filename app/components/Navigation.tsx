"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";

const links = [
  { href: "/", label: "Home", id: "home" },
  { href: "/about", label: "About Me", id: "about" },
  { href: "/portfolio", label: "Portfolio", id: "portfolio" },
  { href: "/contact", label: "Contact Me", id: "contact" },
];

const aboutLinks = [
  { href: "/about#profile", label: "Professional Profile" },
  { href: "/about#skills", label: "Technical Skills" },
  { href: "/about#experience", label: "Work Experience" },
  { href: "/about#education", label: "Education" },
  { href: "/certifications", label: "Certifications & Training" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href === "/portfolio") return pathname === "/portfolio" || pathname.startsWith("/projects");
  if (href === "/about") return pathname === "/about" || pathname === "/certifications";
  return pathname === href;
}

export function Navigation() {
  const pathname = usePathname();
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  function toggleTheme() {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
    setDark(next);
  }

  return (
    <nav className="fixed top-0 right-0 left-0 z-50 border-b border-zinc-200/80 bg-background/90 backdrop-blur-md dark:border-zinc-800/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-5">
        <div className="flex h-12 items-center justify-between gap-3 sm:h-14">
          <Link href="/" className="shrink-0" aria-label="Diego Leo Yodico">
            <img src="/logo-on-light.png" alt="" className="h-8 w-auto dark:hidden" />
            <img src="/logo-on-dark.png" alt="" className="hidden h-8 w-auto dark:block" />
          </Link>
          <div className="hidden min-w-0 flex-1 items-center justify-end gap-5 self-stretch font-sans text-[13px] whitespace-nowrap text-zinc-500 sm:flex dark:text-zinc-400">
            {links.map((link) =>
              link.id === "about" ? (
                <div key={link.href} className="group relative self-stretch">
                  <Link
                    href={link.href}
                    className={`inline-flex h-full items-center gap-0.5 hover:text-foreground ${isActive(pathname, link.href) ? "text-foreground underline underline-offset-4" : ""}`}
                    aria-haspopup="true"
                  >
                    {link.label}
                    <span aria-hidden="true">↗</span>
                  </Link>
                  <div className="invisible absolute top-full left-0 z-20 w-64 pt-2 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    <div className="rounded-xl border border-zinc-200 bg-background p-2 shadow-lg dark:border-zinc-800">
                      {aboutLinks.map((item) => (
                        <Link key={item.href} href={item.href} className="block rounded-lg px-3 py-2 text-sm hover:bg-zinc-100 hover:text-foreground dark:hover:bg-zinc-900">
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`inline-flex items-center gap-0.5 hover:text-foreground ${isActive(pathname, link.href) ? "text-foreground underline underline-offset-4" : ""}`}
                >
                  {link.label}
                  <span aria-hidden="true">↗</span>
                </Link>
              )
            )}
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
              className="inline-flex size-8 shrink-0 items-center justify-center rounded-full text-foreground hover:bg-zinc-100 dark:hover:bg-zinc-800"
            >
              {dark ? <Moon className="size-4" /> : <Sun className="size-4" />}
            </button>
            <button
              type="button"
              className="inline-flex size-8 items-center justify-center rounded-full text-foreground hover:bg-zinc-100 sm:hidden dark:hover:bg-zinc-800"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
        {open && (
          <div id="mobile-nav" className="flex flex-col gap-1 border-t border-zinc-200 py-2 font-sans sm:hidden dark:border-zinc-800">
            {links.map((link) => (
              <div key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-lg px-2 py-2 text-sm ${isActive(pathname, link.href) ? "text-foreground" : "text-zinc-500 dark:text-zinc-400"}`}
                >
                  {link.label}
                </Link>
                {link.id === "about" && (
                  <div className="ml-3 flex flex-col border-l border-zinc-200 pl-3 dark:border-zinc-800">
                    {aboutLinks.map((item) => (
                      <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-lg px-2 py-1.5 text-sm text-zinc-500 dark:text-zinc-400">
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
