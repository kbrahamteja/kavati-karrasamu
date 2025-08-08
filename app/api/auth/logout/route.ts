export async function DELETE() {
  const headers = new Headers()
  headers.append(
    "Set-Cookie",
    ["kk_admin=", "Path=/", "HttpOnly", "SameSite=Lax", process.env.NODE_ENV === "production" ? "Secure" : "", "Max-Age=0"]
      .filter(Boolean)
      .join("; ")
  )
  return new Response(JSON.stringify({ ok: true }), { status: 200, headers })
}
