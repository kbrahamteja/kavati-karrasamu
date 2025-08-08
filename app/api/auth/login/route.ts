export async function POST(req: Request) {
  try {
    const body = await req.json()
    const email: string | undefined = body?.email
    const password: string | undefined = body?.password

    // Simple credential check; replace with a real provider later if needed
    const ADMIN_EMAIL = "admin@kavati.org"
    const ADMIN_PASSWORD = "Kavati#2025"

    const ok = email === ADMIN_EMAIL && password === ADMIN_PASSWORD
    if (!ok) {
      return new Response(JSON.stringify({ ok: false, error: "Invalid credentials" }), { status: 401 })
    }

    const headers = new Headers()
    headers.append(
      "Set-Cookie",
      [
        "kk_admin=1",
        "Path=/",
        "HttpOnly",
        "SameSite=Lax",
        // Use Secure in production; Next.js preview may be http
        process.env.NODE_ENV === "production" ? "Secure" : "",
        "Max-Age=604800", // 7 days
      ]
        .filter(Boolean)
        .join("; ")
    )

    return new Response(JSON.stringify({ ok: true }), { status: 200, headers })
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: "Login failed" }), { status: 500 })
  }
}
