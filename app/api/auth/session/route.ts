export async function GET(req: Request) {
  const cookie = req.headers.get("cookie") || ""
  const isAdmin = /(?:^|;\s*)kk_admin=1(?:;|$)/.test(cookie)
  return Response.json({ isAdmin })
}
