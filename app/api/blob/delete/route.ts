import { del } from "@vercel/blob"

export async function DELETE(req: Request) {
  try {
    const body = await req.json()
    const url = body?.url as string | undefined
    if (!url) {
      return new Response(JSON.stringify({ error: "Missing url" }), { status: 400 })
    }
    await del(url, { token: process.env.BLOB_READ_WRITE_TOKEN })
    return Response.json({ ok: true })
  } catch (err) {
    console.error("Blob delete error:", err)
    return new Response(JSON.stringify({ error: "Delete failed" }), { status: 500 })
  }
}
