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

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  if (!hasDbUrl()) {
    return new Response(JSON.stringify({ error: "Database unavailable" }), { status: 503 })
  }
  try {
    const id = params.id
    const body = await req.json().catch(() => ({}))

    const sql = getSql()
    await ensureEvents(sql)

    // Load existing row
    const rows = await sql /* sql */`SELECT * FROM events WHERE id = ${id}`
    if (!rows || rows.length === 0) {
      return new Response(JSON.stringify({ error: "Not found" }), { status: 404 })
    }
    const cur = rows[0] as any

    // Normalize endDate updates:
    // - undefined => keep current
    // - "" (empty string) => clear to null
    // - non-empty => parse to ISO
    let nextEndDate: string | null
    if (Object.prototype.hasOwnProperty.call(body, "endDate")) {
      const raw = body?.endDate
      if (raw == null) {
        nextEndDate = null
      } else if (String(raw).trim() === "") {
        nextEndDate = null
      } else {
        const parsed = new Date(String(raw))
        if (isNaN(parsed.getTime())) {
          // If invalid, clear to null (safer than throwing)
          nextEndDate = null
        } else {
          nextEndDate = parsed.toISOString()
        }
      }
    } else {
      nextEndDate = toIso(cur.end_date)
    }

    const next = {
      title: body?.title != null ? String(body.title).trim() : String(cur.title),
      date: body?.date != null ? new Date(String(body.date)).toISOString() : toIso(cur.date),
      endDate: nextEndDate,
      location: body?.location != null ? (body.location ? String(body.location).trim() : null) : (cur.location ?? null),
      city: body?.city != null ? (body.city ? String(body.city).trim() : null) : (cur.city ?? null),
      state: body?.state != null ? (body.state ? String(body.state).trim() : null) : (cur.state ?? null),
      country: body?.country != null ? (body.country ? String(body.country).trim() : null) : (cur.country ?? null),
      imageUrl:
        body?.imageUrl != null ? (body.imageUrl ? String(body.imageUrl).trim() : null) : (cur.image_url ?? null),
      description:
        body?.description != null
          ? body.description
            ? String(body.description).trim()
            : null
          : (cur.description ?? null),
      isPublished: body?.isPublished != null ? !!body.isPublished : !!cur.is_published,
    }

    await sql /* sql */`
      UPDATE events
      SET title = ${next.title},
          date = ${next.date},
          end_date = ${next.endDate},
          location = ${next.location},
          city = ${next.city},
          state = ${next.state},
          country = ${next.country},
          image_url = ${next.imageUrl},
          description = ${next.description},
          is_published = ${next.isPublished}
      WHERE id = ${id}
    `

    return Response.json({ id, ...next })
  } catch {
    return new Response(JSON.stringify({ error: "Failed to update event" }), { status: 500 })
  }
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  if (!hasDbUrl()) {
    return new Response(JSON.stringify({ error: "Database unavailable" }), { status: 503 })
  }
  try {
    const id = params.id
    const sql = getSql()
    await ensureEvents(sql)
    await sql /* sql */`DELETE FROM events WHERE id = ${id}`
    return Response.json({ ok: true })
  } catch {
    return new Response(JSON.stringify({ error: "Failed to delete event" }), { status: 500 })
  }
}
