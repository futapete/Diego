"use client";

import { useState } from "react";

export function CodeBlock({ filename, code }: { filename: string; code: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="overflow-hidden rounded-xl border border-black/10 bg-[#f6f6f6] shadow-[0_18px_50px_-28px_rgba(0,0,0,0.55)] dark:border-white/10 dark:bg-[#1e1e1e]">
      <div className="grid grid-cols-[4.75rem_1fr_4.75rem] items-center border-b border-black/10 bg-[#ececec] px-3 py-2.5 dark:border-white/10 dark:bg-[#2b2b2b]">
        <span className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
        </span>
        <p className="truncate text-center font-mono text-[11px] text-zinc-500 dark:text-zinc-400">{filename}</p>
        <button type="button" onClick={copy} className="justify-self-end font-mono text-[11px] font-medium tracking-[0.14em] text-zinc-500 uppercase hover:text-foreground">
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="max-w-full overflow-x-auto bg-white px-4 py-4 font-mono text-[12px] leading-6 whitespace-pre-wrap text-zinc-800 [overflow-wrap:anywhere] sm:px-5 sm:text-[13px] sm:whitespace-pre sm:[overflow-wrap:normal] dark:bg-[#1a1a1a] dark:text-zinc-100">
        <code>{code}</code>
      </pre>
    </div>
  );
}
