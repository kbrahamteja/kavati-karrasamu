import { getSql, ensureLocations, hasDbUrl } from "@/lib/db"

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  if (!hasDbUrl()) {
    return new Response(JSON.stringify({ error: "Database unavailable" }), { status: 503 })
  }
  try {
    const id = params.id
    const body = await req.json().catch(() => ({}))
    const sql = getSql()
    await ensureLocations(sql)

    const rows = await sql /* sql */`SELECT * FROM locations WHERE id = ${id}`
    if (!rows || rows.length === 0) {
      return new Response(JSON.stringify({ error: "Not found" }), { status: 404 })
    }
    const cur = rows[0] as any

    const next = {
      city: body?.city !== undefined ? (body.city ? String(body.city).trim() : null) : (cur.city ?? null),
      state: body?.state !== undefined ? (body.state ? String(body.state).trim() : null) : (cur.state ?? null),
      country: body?.country !== undefined ? String(body.country).trim() : String(cur.country),
      active: body?.active !== undefined ? !!body.active : !!cur.active,
    }

    await sql /* sql */`
      UPDATE locations
      SET city = ${next.city},
          state = ${next.state},
          country = ${next.country},
          active = ${next.active}
      WHERE id = ${id}
    `
    return Response.json({ id, ...next })
  } catch {
    return new Response(JSON.stringify({ error: "Failed to update location" }), { status: 500 })
  }
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  if (!hasDbUrl()) {
    return new Response(JSON.stringify({ error: "Database unavailable" }), { status: 503 })
  }
  try {
    const id = params.id
    const sql = getSql()
    await ensureLocations(sql)
    await sql /* sql */`DELETE FROM locations WHERE id = ${id}`
    return Response.json({ ok: true })
  } catch {
    return new Response(JSON.stringify({ error: "Failed to delete location" }), { status: 500 })
  }
}
