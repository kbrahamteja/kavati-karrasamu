import { getSql, ensureLocations, hasDbUrl } from "@/lib/db"

export async function GET() {
  if (!hasDbUrl()) {
    return Response.json({ locations: [] }, { status: 200, headers: { "x-db": "disabled" } })
  }
  try {
    const sql = getSql()
    await ensureLocations(sql)
    const rows = await sql /* sql */`
      SELECT id, city, state, country, active
      FROM locations
      ORDER BY created_at DESC
    `
    return Response.json({
      locations: rows.map((r: any) => ({
        id: String(r.id),
        city: r.city == null ? null : String(r.city),
        state: r.state == null ? null : String(r.state),
        country: String(r.country),
        active: !!r.active,
      })),
    })
  } catch {
    return Response.json({ locations: [] }, { status: 200, headers: { "x-db": "fallback" } })
  }
}

export async function POST(req: Request) {
  if (!hasDbUrl()) {
    return new Response(JSON.stringify({ error: "Database unavailable" }), { status: 503 })
  }
  try {
    const body = await req.json()
    const country = String(body?.country || "").trim()
    if (!country) {
      return new Response(JSON.stringify({ error: "Missing required field (country)" }), { status: 400 })
    }
    const city = body?.city ? String(body.city).trim() : null
    const state = body?.state ? String(body.state).trim() : null
    const active = typeof body?.active === "boolean" ? !!body.active : true

    const sql = getSql()
    await ensureLocations(sql)
    const id = (globalThis.crypto?.randomUUID?.() as string) || Math.random().toString(36).slice(2)
    await sql /* sql */`
      INSERT INTO locations (id, city, state, country, active)
      VALUES (${id}, ${city}, ${state}, ${country}, ${active})
    `
    return Response.json({ id, city, state, country, active })
  } catch {
    return new Response(JSON.stringify({ error: "Failed to create location" }), { status: 500 })
  }
}
