export type VisitDay = {
  date: string
  visitors: number
  pageviews: number
}

export type VisitStats = {
  visitors: number
  pageviews: number
  days: VisitDay[]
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
    visitors?: number
    pageviews?: number
  }[]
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
  const dates = recentDates(7)
  const [count, aggregate] = await Promise.all([
    query<CountResponse>("count", {}),
    query<AggregateResponse>("aggregate", {
      since: dates[0],
      until: dates[dates.length - 1],
      by: "day",
    }),
  ])
  if (!count?.data) return null

  const byDate = new Map(
    (aggregate?.data ?? []).map((row) => [row.timestamp?.slice(0, 10), row]),
  )

  return {
    visitors: count.data.visitors ?? 0,
    pageviews: count.data.pageviews ?? 0,
    days: dates.map((date) => ({
      date,
      visitors: byDate.get(date)?.visitors ?? 0,
      pageviews: byDate.get(date)?.pageviews ?? 0,
    })),
  }
}
