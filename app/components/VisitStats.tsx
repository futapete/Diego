"use client"

import { useEffect, useState } from "react"
import type { VisitStats } from "../lib/web-analytics"

const number = new Intl.NumberFormat("en")
const squares = 14

export function VisitStats() {
  const [stats, setStats] = useState<VisitStats | null>(null)

  useEffect(() => {
    let active = true
    fetch("/api/analytics")
      .then((response) => response.json())
      .then((data) => {
        if (active && data.ok) setStats(data)
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])

  return (
    <section aria-label="Visitors" className="grid w-full max-w-xl grid-cols-2 gap-3">
      <Contribution label="Visitors" count={stats?.visitors} />
      <Contribution label="Page views" count={stats?.pageviews} />
    </section>
  )
}

function Contribution({ label, count }: { label: string; count?: number }) {
  const filled = count == null ? 0 : Math.min(squares, count)
  return (
    <div className="border border-zinc-200 bg-white px-3 py-3 dark:border-zinc-800 dark:bg-zinc-950">
      <p className="font-[family-name:var(--font-display)] text-3xl leading-none font-medium tracking-tight text-zinc-950 tabular-nums dark:text-white">
        {count == null ? "—" : number.format(count)}
      </p>
      <p className="mt-2 font-mono text-[10px] leading-none font-medium tracking-[0.16em] text-zinc-600 uppercase dark:text-zinc-300">
        {label}
      </p>
      <div className="mt-3 grid grid-cols-7 gap-[3px]">
        {Array.from({ length: squares }, (_, index) => (
          <span
            key={index}
            className={`size-[11px] rounded-[2px] ${index < filled ? "bg-zinc-950 dark:bg-zinc-100" : "bg-zinc-200 dark:bg-zinc-800"}`}
          />
        ))}
      </div>
    </div>
  )
}
