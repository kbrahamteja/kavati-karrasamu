export function formatDate(iso: string, locale: string) {
  try {
    const d = new Date(iso)
    return new Intl.DateTimeFormat(locale === "ta" ? "ta-IN" : "en-GB", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(d)
  } catch {
    return iso
  }
}
