export const dynamic = "force-dynamic"

export async function GET() {
  // Simple health endpoint to detect when API routes are ready
  return Response.json({ ok: true })
}
