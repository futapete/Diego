import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <span>Diego Leo Yodico</span>
        <div className="flex gap-4">
          <Link href="/about" className="hover:text-foreground">About</Link>
          <Link href="/portfolio" className="hover:text-foreground">Portfolio</Link>
          <Link href="/contact" className="hover:text-foreground">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
