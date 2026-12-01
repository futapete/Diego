"use client"

import { useEffect, useId, useRef, useState, type ReactNode } from "react"
import type { VisitDay, VisitStats } from "../lib/web-analytics"

const number = new Intl.NumberFormat("en")
const rate = new Intl.NumberFormat("en", { maximumFractionDigits: 1, minimumFractionDigits: 1 })

export function VisitStats() {
  const [stats, setStats] = useState<VisitStats | null>(null)
  const seen = useInView()
  const reduce = useReducedMotion()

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

  const recent = stats?.days.slice(-7) ?? []
  const firstLive = recent.findIndex((day) => day.visitors > 0 || day.pageviews > 0)
  const week = firstLive > 0 ? recent.slice(firstLive) : recent
  const pagesPerVisit = stats && stats.visitors > 0 ? stats.pageviews / stats.visitors : null
  const range = week.length > 0 && week.length < 7 ? `Since ${weekday(week[0].date)}` : "Last 7 days"

  return (
    <section
      ref={seen.ref}
      aria-label="Visitors"
      className="w-full transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_-18px_rgba(0,0,0,0.55)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:shadow-none lg:max-w-xl"
    >
      <div className="grid grid-cols-[2fr_3fr] grid-rows-[auto_auto_auto_auto] border border-zinc-200 dark:border-zinc-800">
        <Stat
          label="Visitors"
          total={stats?.visitors}
          active={seen.visible}
          reduce={reduce}
          invert
          pill={<TrendPill value={stats?.trend.visitors} />}
          days={week}
          field="visitors"
        />
        <Stat
          label="Page views"
          total={stats?.pageviews}
          active={seen.visible}
          reduce={reduce}
          pill={
            <span className="rounded-full bg-zinc-100 px-1.5 py-0.5 font-mono text-[10px] leading-none text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
              {pagesPerVisit == null ? "— pages / visit" : `${rate.format(pagesPerVisit)} pages / visit`}
            </span>
          }
          days={week}
          field="pageviews"
        />
      </div>
      <p className="mt-2 font-mono text-[10px] leading-relaxed tracking-[0.12em] text-zinc-400">
        {stats ? `${range} · Top page: ${stats.topPage ?? "Home"} · via Vercel Analytics` : "Last 7 days · via Vercel Analytics"}
      </p>
    </section>
  )
}

function Stat({
  label,
  total,
  active,
  reduce,
  invert,
  pill,
  days,
  field,
}: {
  label: string
  total?: number
  active: boolean
  reduce: boolean
  invert?: boolean
  pill: ReactNode
  days: VisitDay[]
  field: "visitors" | "pageviews"
}) {
  const shown = useCountUp(total, active, reduce)

  return (
    <div className={`row-span-4 grid grid-rows-subgrid gap-y-2 px-3 py-4 sm:px-5 sm:py-5 ${invert ? "border-r border-zinc-200 bg-foreground text-background dark:border-zinc-800" : "bg-background"}`}>
      <p className="self-end font-[family-name:var(--font-display)] text-3xl leading-none font-medium tracking-tight tabular-nums sm:text-5xl">
        {shown == null ? "—" : number.format(shown)}
      </p>
      <div className="self-start">{pill}</div>
      <p className={`font-mono text-[10px] font-medium tracking-[0.18em] uppercase ${invert ? "opacity-80" : "text-zinc-500 dark:text-zinc-400"}`}>
        {label}
      </p>
      <Sparkline days={days} field={field} invert={invert} draw={active} reduce={reduce} />
    </div>
  )
}

function TrendPill({ value }: { value?: number | null }) {
  if (value === undefined) return null
  const text = value == null ? "↑ new vs last week" : `${value > 0 ? "↑" : value < 0 ? "↓" : "→"} ${Math.abs(value)}% vs last week`
  return (
    <span className="rounded-full bg-white/10 px-1.5 py-0.5 font-mono text-[10px] leading-none text-zinc-200 dark:bg-black/10 dark:text-zinc-800">
      {text}
    </span>
  )
}

function Sparkline({
  days,
  field,
  invert,
  draw,
  reduce,
}: {
  days: VisitDay[]
  field: "visitors" | "pageviews"
  invert?: boolean
  draw: boolean
  reduce: boolean
}) {
  const id = useId().replace(/:/g, "")
  const [hover, setHover] = useState<number | null>(null)
  const width = 120
  const height = 32
  const series = days.length > 0 ? days : []
  const values = series.map((day) => day[field])
  const max = Math.max(...values, 1)
  const min = Math.min(...values, 0)
  const span = max - min || 1
  const coords = values.map((value, index) => {
    const x = values.length <= 1 ? width / 2 : (index / (values.length - 1)) * width
    const y = height - ((value - min) / span) * (height - 8) - 4
    return { x, y }
  })
  const line = coords.map((point) => `${point.x.toFixed(1)},${point.y.toFixed(1)}`).join(" ")
  const area = coords.length
    ? `M${coords[0].x.toFixed(1)},${height} ${coords.map((point) => `L${point.x.toFixed(1)},${point.y.toFixed(1)}`).join(" ")} L${coords[coords.length - 1].x.toFixed(1)},${height} Z`
    : ""
  const today = coords[coords.length - 1]
  const tip = hover != null ? series[hover] : null
  const unit = field === "pageviews" ? "views" : "visitors"

  function nearest(event: React.PointerEvent<SVGSVGElement>) {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width) * width
    let index = 0
    let best = Number.POSITIVE_INFINITY
    coords.forEach((point, pointIndex) => {
      const distance = Math.abs(point.x - x)
      if (distance < best) {
        best = distance
        index = pointIndex
      }
    })
    setHover(index)
  }

  return (
    <div className="relative">
      {tip && hover != null && coords[hover] && (
        <p
          className="pointer-events-none absolute -top-6 z-10 -translate-x-1/2 rounded bg-zinc-950 px-1.5 py-0.5 font-mono text-[10px] whitespace-nowrap text-white"
          style={{ left: `${(coords[hover].x / width) * 100}%` }}
        >
          {weekday(tip.date)} · {number.format(tip[field])} {unit}
        </p>
      )}
      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        className="h-8 w-full"
        onPointerMove={nearest}
        onPointerLeave={() => setHover(null)}
      >
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="currentColor" stopOpacity={invert ? 0.45 : 0.28} />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        {area && (
          <path
            d={area}
            fill={`url(#${id})`}
            style={{ opacity: reduce || draw ? 1 : 0, transition: reduce ? "none" : "opacity 700ms ease" }}
          />
        )}
        {line && (
          <polyline
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray={1}
            points={line}
            style={{ strokeDashoffset: reduce || draw ? 0 : 1, transition: reduce ? "none" : "stroke-dashoffset 900ms ease-out" }}
          />
        )}
        {today && (
          <circle cx={today.x} cy={today.y} r="2.2" fill="currentColor" className={invert ? "drop-shadow-[0_0_4px_rgba(255,255,255,0.9)]" : ""} />
        )}
      </svg>
    </div>
  )
}

function weekday(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en", { weekday: "short", timeZone: "UTC" })
}

function useInView() {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setVisible(true)
    }, { threshold: 0.4 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return { ref, visible }
}

function useReducedMotion() {
  const [reduce, setReduce] = useState(false)

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const apply = () => setReduce(query.matches)
    apply()
    query.addEventListener("change", apply)
    return () => query.removeEventListener("change", apply)
  }, [])

  return reduce
}

function useCountUp(target: number | undefined, active: boolean, reduce: boolean) {
  const [value, setValue] = useState<number | null>(target == null ? null : 0)

  useEffect(() => {
    if (target == null) {
      setValue(null)
      return
    }
    if (!active) return
    if (reduce) {
      setValue(target)
      return
    }
    const start = performance.now()
    let frame = 0
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / 900)
      const eased = 1 - (1 - progress) ** 3
      setValue(Math.round(target * eased))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [active, reduce, target])

  return value
}
