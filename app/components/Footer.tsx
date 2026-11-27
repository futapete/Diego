import Link from "next/link";

const channels = [
  { label: "Gmail", href: "mailto:diegleo09@gmail.com", src: "https://cdn.simpleicons.org/gmail/111111" },
  { label: "WhatsApp", href: "https://wa.me/639771559576", src: "https://cdn.simpleicons.org/whatsapp/111111" },
  { label: "Messenger", href: "https://m.me/diegleoyodico", src: "https://cdn.simpleicons.org/messenger/111111" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/diego-leo-yodico-80b763323/", src: "https://cdn.jsdelivr.net/npm/simple-icons@11.15.0/icons/linkedin.svg" },
];

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800">
      <div className="flex flex-col items-center px-4 py-8 md:hidden">
        <Link href="/" aria-label="Diego Leo Yodico">
          <img src="/logo-on-light.png" alt="" className="h-8 w-auto dark:hidden" />
          <img src="/logo-on-dark.png" alt="" className="hidden h-8 w-auto dark:block" />
        </Link>
        <div className="mt-5 flex w-full items-center justify-evenly">
          {channels.map((channel) => (
            <a
              key={channel.label}
              href={channel.href}
              aria-label={channel.label}
              {...(channel.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="inline-flex size-11 items-center justify-center"
            >
              <img src={channel.src} alt="" className="size-6 dark:invert" />
            </a>
          ))}
        </div>
        <p className="mt-4 text-center text-sm text-zinc-500">Software Developer and Technical Consultant</p>
      </div>
      <div className="mx-auto hidden max-w-6xl items-center justify-between gap-8 px-5 py-6 md:flex">
        <div className="flex items-center gap-4">
          <Link href="/" aria-label="Diego Leo Yodico" className="shrink-0">
            <img src="/logo-on-light.png" alt="" className="h-8 w-auto dark:hidden" />
            <img src="/logo-on-dark.png" alt="" className="hidden h-8 w-auto dark:block" />
          </Link>
          <p className="text-sm text-zinc-500">Software Developer and Technical Consultant</p>
        </div>
        <div className="flex items-center gap-2">
          {channels.map((channel) => (
            <a
              key={channel.label}
              href={channel.href}
              aria-label={channel.label}
              {...(channel.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="inline-flex size-11 items-center justify-center"
            >
              <img src={channel.src} alt="" className="size-6 dark:invert" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
