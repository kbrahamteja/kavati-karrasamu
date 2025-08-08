import { getSql, ensureEnquiries, hasDbUrl } from "@/lib/db"

export async function GET() {
  // If DB URL is not present or invalid, respond with an empty list
  if (!hasDbUrl()) {
    return Response.json({ enquiries: [] }, { status: 200, headers: { "x-db": "disabled" } })
  }
  try {
    const sql = getSql()
    await ensureEnquiries(sql)
    const rows = await sql/* sql */`
      SELECT id, name, email, phone, message, created_at, handled
      FROM enquiries
      ORDER BY created_at DESC
    `
    return Response.json({
      enquiries: rows.map((r: any) => ({
        id: String(r.id),
        name: String(r.name),
        email: String(r.email),
        phone: r.phone == null ? null : String(r.phone),
        message: String(r.message),
        createdAt:
          (r.created_at as Date)?.toISOString?.() ??
          (typeof r.created_at === "string" ? r.created_at : String(r.created_at)),
        handled: !!r.handled,
      })),
    })
  } catch {
    // Fallback without logging an error to avoid noisy deploy logs
    return Response.json({ enquiries: [] }, { status: 200, headers: { "x-db": "fallback" } })
  }
}

export async function POST(req: Request) {
  if (!hasDbUrl()) {
    return new Response(JSON.stringify({ error: "Database unavailable" }), { status: 503 })
  }
  try {
    const body = await req.json()
    const name = String(body?.name || "").trim()
    const email = String(body?.email || "").trim()
    const phone = body?.phone ? String(body.phone).trim() : null
    const message = String(body?.message || "").trim()
    if (!name || !email || !message) {
      return new Response(JSON.stringify({ error: "Missing required fields" }), { status: 400 })
    }
    const sql = getSql()
    await ensureEnquiries(sql)
    const id = (globalThis.crypto?.randomUUID?.() as string) || Math.random().toString(36).slice(2)
    const createdAt = new Date().toISOString()
    const handled = false
    await sql/* sql */`
      INSERT INTO enquiries (id, name, email, phone, message, created_at, handled)
      VALUES (${id}, ${name}, ${email}, ${phone}, ${message}, ${createdAt}, ${handled})
    `
    return Response.json({ id, name, email, phone, message, createdAt, handled })
  } catch {
    return new Response(JSON.stringify({ error: "Failed to create enquiry" }), { status: 500 })
  }
}
