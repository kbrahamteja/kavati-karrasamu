const _polyfillHeadersGetAll = (() => {
  try {
    const proto = (Headers as any)?.prototype
    if (proto && typeof (proto as any).getAll !== "function") {
      ;(proto as any).getAll = function (name: string) {
        const v = this.get(name)
        return v == null ? [] : [v]
      }
    }
  } catch {}
})()

import { put } from "@vercel/blob"

export const dynamic = "force-dynamic"

function sanitize(name: string) {
  return name.replace(/[^a-zA-Z0-9._-]/g, "_")
}

export async function POST(req: Request) {
  try {
    const token = process.env.BLOB_READ_WRITE_TOKEN
    if (!token) {
      return new Response(
        JSON.stringify({ error: "Blob token missing. Set BLOB_READ_WRITE_TOKEN in your Vercel project settings." }),
        { status: 500 }
      )
    }

    const form = await req.formData()
    const file = form.get("file") as File | null
    const access = (form.get("access") as "public" | "private" | null) || "public"

    if (!file) {
      return new Response(JSON.stringify({ error: "No file provided" }), { status: 400 })
    }

    const size = Number((file as any).size ?? 0)
    const MAX_BYTES = 50 * 1024 * 1024
    if (!Number.isFinite(size) || size <= 0) {
      return new Response(JSON.stringify({ error: "Empty or unreadable file" }), { status: 400 })
    }
    if (size > MAX_BYTES) {
      return new Response(JSON.stringify({ error: "File too large (max 50MB)" }), { status: 413 })
    }

    const arrayBuffer = await file.arrayBuffer()
    const contentType = file.type || "application/octet-stream"

    const safeName = sanitize(file.name || "upload")
    const pathname = `uploads/${Date.now()}-${Math.random().toString(36).slice(2)}-${safeName}`

    // Pass ArrayBuffer (or Blob) to avoid non-standard BodyInit edge cases
    const res = await put(pathname, arrayBuffer, {
      access,
      token,
      contentType,
      addRandomSuffix: false,
    })

    return Response.json({
      url: res.url,
      pathname: res.pathname,
      size,
      contentType,
    })
  } catch (err: any) {
    console.error("Blob upload error:", err)
    return new Response(JSON.stringify({ error: err?.message || "Upload failed" }), { status: 500 })
  }
}
