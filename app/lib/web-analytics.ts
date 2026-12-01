export type VisitDay = {
  date: string
  visitors: number
  pageviews: number
}

export type VisitStats = {
  visitors: number
  pageviews: number
  days: VisitDay[]
  trend: {
    visitors: number | null
    pageviews: number | null
  }
  topPage: string | null
  updatedAt: number
}

type CountResponse = {
  data?: {
    visitors?: number
    pageviews?: number
  }
}

type AggregateResponse = {
  data?: {
    timestamp?: string
    requestPath?: string
    visitors?: number
    pageviews?: number
  }[]
}

const pageNames: Record<string, string> = {
  "/": "Home",
  "/portfolio": "Portfolio",
  "/about": "About",
  "/contact": "Contact",
  "/certifications": "Certifications",
  "/cv": "CV",
  "/projects/5": "TaskFlow",
  "/projects/4": "Double K",
  "/projects/1": "KG3",
  "/projects/2": "ShopDesk",
}

function change(current: number, previous: number) {
  if (previous <= 0) return current > 0 ? null : 0
  return Math.round(((current - previous) / previous) * 100)
}

function credentials() {
  const token = process.env.VERCEL_TOKEN
  const projectId = process.env.VERCEL_PROJECT_ID
  if (!token || !projectId) return null
  const params = new URLSearchParams({ projectId })
  if (process.env.VERCEL_TEAM_ID) params.set("teamId", process.env.VERCEL_TEAM_ID)
  return { token, params }
}

async function query<T>(path: "count" | "aggregate", extra: Record<string, string>) {
  const auth = credentials()
  if (!auth) return null
  const params = new URLSearchParams(auth.params)
  for (const [key, value] of Object.entries(extra)) params.set(key, value)
  const response = await fetch(`https://api.vercel.com/v1/query/web-analytics/visits/${path}?${params}`, {
    headers: { Authorization: `Bearer ${auth.token}` },
    next: { revalidate: 300 },
  })
  if (!response.ok) return null
  return (await response.json()) as T
}

function recentDates(count: number) {
  const end = new Date()
  end.setUTCHours(0, 0, 0, 0)
  return Array.from({ length: count }, (_, index) => {
    const day = new Date(end)
    day.setUTCDate(end.getUTCDate() - (count - 1 - index))
    return day.toISOString().slice(0, 10)
  })
}

export async function getProjectViews(paths: string[]) {
  const counts = await Promise.all(
    paths.map(async (path) => {
      const count = await query<CountResponse>("count", {
        filter: `requestPath eq '${path}'`,
      })
      return [path, count?.data?.pageviews ?? null] as const
    }),
  )
  return Object.fromEntries(counts) as Record<string, number | null>
}

export async function getVisitStats(): Promise<VisitStats | null> {
  const dates = recentDates(14)
  const [count, aggregate, pages] = await Promise.all([
    query<CountResponse>("count", {}),
    query<AggregateResponse>("aggregate", {
      since: dates[0],
      until: dates[dates.length - 1],
      by: "day",
    }),
    query<AggregateResponse>("aggregate", {
      since: dates[7],
      until: dates[dates.length - 1],
      by: "requestPath",
      limit: "8",
    }),
  ])
  if (!count?.data) return null

  const byDate = new Map(
    (aggregate?.data ?? []).map((row) => [row.timestamp?.slice(0, 10), row]),
  )
  const days = dates.map((date) => ({
    date,
    visitors: byDate.get(date)?.visitors ?? 0,
    pageviews: byDate.get(date)?.pageviews ?? 0,
  }))
  const previous = days.slice(0, 7)
  const current = days.slice(7)
  const sum = (rows: VisitDay[], key: "visitors" | "pageviews") => rows.reduce((total, day) => total + day[key], 0)
  const top = (pages?.data ?? []).find((row) => row.requestPath && row.requestPath !== "Others" && pageNames[row.requestPath])

  return {
    visitors: count.data.visitors ?? 0,
    pageviews: count.data.pageviews ?? 0,
    days,
    trend: {
      visitors: change(sum(current, "visitors"), sum(previous, "visitors")),
      pageviews: change(sum(current, "pageviews"), sum(previous, "pageviews")),
    },
    topPage: top?.requestPath ? pageNames[top.requestPath] : null,
    updatedAt: Date.now(),
  }
}
