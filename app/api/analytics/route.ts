import { NextResponse } from "next/server"
import { getVisitStats } from "../../lib/web-analytics"

export const revalidate = 300

export async function GET() {
  const stats = await getVisitStats()
  if (!stats) return NextResponse.json({ ok: false })
  return NextResponse.json({ ok: true, ...stats })
}
