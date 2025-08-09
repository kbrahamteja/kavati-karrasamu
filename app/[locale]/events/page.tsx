"use client"

import { useParams } from "next/navigation"
import { useContent } from "@/components/content-provider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CalendarDays, MapPin } from "lucide-react"
import { t } from "@/lib/i18n"
import { formatDate } from "@/lib/format"
import { isEventLive } from "@/lib/event-utils"
import { LivePill } from "@/components/live-pill"

export default function EventsPage() {
  const params = useParams()
  const locale = (params?.locale as string) || "en"
  const { state } = useContent()
  const events = [...state.events]
    .filter((e) => e.isPublished)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-6">{t(locale, "events")}</h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {events.length === 0 && <p className="text-muted-foreground">{t(locale, "no_upcoming_events")}</p>}
        {events.map((ev) => {
          const live = isEventLive(ev)
          return (
            <Card key={ev.id} className="overflow-hidden">
              {ev.imageUrl ? (
                <img src={ev.imageUrl || "/placeholder.svg"} alt={ev.title} className="h-40 w-full object-cover" />
              ) : (
                <img src="/placeholder.svg?height=160&width=640" alt={ev.title} className="h-40 w-full object-cover" />
              )}
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-lg">{ev.title}</CardTitle>
                  {live && <LivePill />}
                </div>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CalendarDays className="h-4 w-4" />
                  <span>{formatDate(ev.date, locale)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span>
                    {[ev.location, ev.city, ev.state, ev.country]
                      .filter((p): p is string => typeof p === "string" && p.trim().length > 0)
                      .join(", ")}
                  </span>
                </div>
                {ev.description && <p className="mt-2 line-clamp-3">{ev.description}</p>}
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
