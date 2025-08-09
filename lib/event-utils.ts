export function isEventLive(ev: { date: string; endDate?: string | null }): boolean {
  if (!ev?.date) return false
  const now = Date.now()
  const start = new Date(ev.date).getTime()
  if (!Number.isFinite(start)) return false

  // If endDate is provided and valid, live between [start, end)
  if (ev.endDate && String(ev.endDate).trim() !== "") {
    const end = new Date(ev.endDate).getTime()
    if (!Number.isFinite(end)) {
      // Invalid end date: treat as no end
      return now >= start
    }
    return start <= now && now < end
  }

  // No end date => live once it starts, never ends
  return now >= start
}
