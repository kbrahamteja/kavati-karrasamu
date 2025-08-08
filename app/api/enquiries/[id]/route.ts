import { getSql, ensureEnquiries, hasDbUrl } from "@/lib/db"

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  if (!hasDbUrl()) {
    return new Response(JSON.stringify({ error: "Database unavailable" }), { status: 503 })
  }
  try {
    const id = params.id
    const body = await req.json().catch(() => ({}))
    const handled = typeof (body as any)?.handled === "boolean" ? !!(body as any).handled : true
    const sql = getSql()
    await ensureEnquiries(sql)
    const res = await sql/* sql */`
      UPDATE enquiries SET handled = ${handled} WHERE id = ${id}
      RETURNING id, name, email, phone, message, created_at, handled
    `
    if (!res || res.length === 0) {
      return new Response(JSON.stringify({ error: "Not found" }), { status: 404 })
    }
    const r = res[0]
    return Response.json({
      id: String(r.id),
      name: String(r.name),
      email: String(r.email),
      phone: r.phone == null ? null : String(r.phone),
      message: String(r.message),
      createdAt:
        (r.created_at as Date)?.toISOString?.() ??
        (typeof r.created_at === "string" ? r.created_at : String(r.created_at)),
      handled: !!r.handled,
    })
  } catch {
    return new Response(JSON.stringify({ error: "Failed to update enquiry" }), { status: 500 })
  }
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  if (!hasDbUrl()) {
    return new Response(JSON.stringify({ error: "Database unavailable" }), { status: 503 })
  }
  try {
    const id = params.id
    const sql = getSql()
    await ensureEnquiries(sql)
    await sql/* sql */`DELETE FROM enquiries WHERE id = ${id}`
    return Response.json({ ok: true })
  } catch {
    return new Response(JSON.stringify({ error: "Failed to delete enquiry" }), { status: 500 })
  }
}
