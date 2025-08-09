import { getSql, ensureEvents, hasDbUrl } from "@/lib/db"

function toIso(value: any) {
  if (value == null) return null
  if (typeof value === "string") return value
  if (value instanceof Date) return value.toISOString()
  try {
    return new Date(value).toISOString()
  } catch {
    return String(value)
  }
}

export async function GET() {
  if (!hasDbUrl()) {
    return Response.json({ events: [] }, { status: 200, headers: { "x-db": "disabled" } })
  }
  try {
    const sql = getSql()
    await ensureEvents(sql)
    const rows = await sql /* sql */`
      SELECT id, title, date, end_date, location, city, state, country, image_url, description, is_published
      FROM events
      ORDER BY date ASC
    `
    return Response.json({
      events: rows.map((r: any) => ({
        id: String(r.id),
        title: String(r.title),
        date: toIso(r.date),
        endDate: toIso(r.end_date),
        location: r.location == null ? null : String(r.location),
        city: r.city == null ? null : String(r.city),
        state: r.state == null ? null : String(r.state),
        country: r.country == null ? null : String(r.country),
        imageUrl: r.image_url == null ? null : String(r.image_url),
        description: r.description == null ? null : String(r.description),
        isPublished: !!r.is_published,
      })),
    })
  } catch {
    return Response.json({ events: [] }, { status: 200, headers: { "x-db": "fallback" } })
  }
}

export async function POST(req: Request) {
  if (!hasDbUrl()) {
    return new Response(JSON.stringify({ error: "Database unavailable" }), { status: 503 })
  }
  try {
    const body = await req.json()
    const title = String(body?.title || "").trim()
    const dateRaw = String(body?.date || "").trim()
    if (!title || !dateRaw) {
      return new Response(JSON.stringify({ error: "Missing required fields (title, date)" }), { status: 400 })
    }
    const endDate = body?.endDate ? new Date(String(body.endDate)).toISOString() : null
    const location = body?.location ? String(body.location).trim() : null
    const city = body?.city ? String(body.city).trim() : null
    const state = body?.state ? String(body.state).trim() : null
    const country = body?.country ? String(body.country).trim() : null
    const imageUrl = body?.imageUrl ? String(body.imageUrl).trim() : null
    const description = body?.description ? String(body.description).trim() : null
    const isPublished = typeof body?.isPublished === "boolean" ? !!body.isPublished : true

    const sql = getSql()
    await ensureEvents(sql)
    const id = (globalThis.crypto?.randomUUID?.() as string) || Math.random().toString(36).slice(2)

    await sql /* sql */`
      INSERT INTO events (id, title, date, end_date, location, city, state, country, image_url, description, is_published)
      VALUES (${id}, ${title}, ${new Date(dateRaw).toISOString()}, ${endDate}, ${location}, ${city}, ${state}, ${country}, ${imageUrl}, ${description}, ${isPublished})
    `

    return Response.json({
      id,
      title,
      date: new Date(dateRaw).toISOString(),
      endDate,
      location,
      city,
      state,
      country,
      imageUrl,
      description,
      isPublished,
    })
  } catch {
    return new Response(JSON.stringify({ error: "Failed to create event" }), { status: 500 })
  }
}
