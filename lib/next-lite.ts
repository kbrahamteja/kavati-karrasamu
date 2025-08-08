export async function waitForApiReady(
  opts: { timeoutMs?: number; intervalMs?: number; url?: string } = {}
) {
  const timeoutMs = opts.timeoutMs ?? 1200
  const intervalMs = opts.intervalMs ?? 180
  const url = opts.url ?? "/api/health"

  const start = performance.now()
  while (performance.now() - start < timeoutMs) {
    try {
      const res = await fetch(url, { cache: "no-store" })
      if (res.ok) return true
    } catch {
      // ignore and retry
    }
    await new Promise((r) => setTimeout(r, intervalMs))
  }
  // Timed out; continue anyway
  return false
}
