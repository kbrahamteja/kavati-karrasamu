"use client"

import { MapPin } from "lucide-react"

type Props = {
  location?: string | null
  city?: string | null
  state?: string | null
  country?: string | null
  className?: string
}

export function EventAddressLink({ location, city, state, country, className }: Props) {
  const parts = [location, city, state, country].filter(
    (p): p is string => typeof p === "string" && p.trim().length > 0,
  )
  if (parts.length === 0) return null

  const label = parts.join(", ")
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(label)}`

  return (
    <div className={["flex items-center gap-2", className].filter(Boolean).join(" ")}>
      <MapPin className="h-4 w-4" />
      <a
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${label} in Google Maps`}
        title={`Open in Google Maps`}
        className="underline decoration-dotted underline-offset-2 text-muted-foreground hover:text-foreground hover:decoration-solid"
      >
        {label}
      </a>
    </div>
  )
}
