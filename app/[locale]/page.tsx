"use client"

import { useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CalendarDays, MapPin, ArrowRight } from "lucide-react"
import Link from "next/link"
import { useContent } from "@/components/content-provider"
import { HeroSlider } from "@/components/hero-slider"
import { EnquiryForm } from "@/components/enquiry-form"
import { t } from "@/lib/i18n"
import { formatDate } from "@/lib/format"
import { LivePill } from "@/components/live-pill"
import { isEventLive } from "@/lib/event-utils"

export default function HomePage() {
  const params = useParams()
  const locale = (params?.locale as string) || "en"
  const { state } = useContent()
  const upcoming = [...state.events]
    .filter((e) => e.isPublished)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 3)

  return (
    <div>
      <HeroSlider slides={state.slides} locale={locale} />
      <section className="container mx-auto px-4 py-12 grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold mb-3">{t(locale, "about_title")}</h2>
          <p className="text-muted-foreground mb-2">{t(locale, "org_about")}</p>
          <Link href={`/${locale}/events`}>
            <Button variant="link" className="px-0">
              {t(locale, "view_all_events")}
              <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          </Link>
        </div>
        <div className="grid gap-4">
          <h3 className="text-xl font-semibold">{t(locale, "upcoming_events")}</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {upcoming.length === 0 && (
              <p className="text-sm text-muted-foreground">{t(locale, "no_upcoming_events")}</p>
            )}
            {upcoming.map((ev) => {
              const live = isEventLive(ev)
              return (
                <Card key={ev.id} className="overflow-hidden">
                  {ev.imageUrl ? (
                    <img src={ev.imageUrl || "/placeholder.svg"} alt={ev.title} className="h-32 w-full object-cover" />
                  ) : (
                    <img
                      src="/placeholder.svg?height=128&width=640"
                      alt={ev.title}
                      className="h-32 w-full object-cover"
                    />
                  )}
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between gap-2">
                      <CardTitle className="text-base">{ev.title}</CardTitle>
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
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-muted/40">
        <div className="container mx-auto px-4 py-12">
          <h3 className="text-xl font-semibold mb-4">{t(locale, "coaching_locations")}</h3>
          <div className="flex flex-wrap gap-2">
            {state.locations
              .filter((l) => l.active)
              .map((l) => (
                <Badge key={l.id} variant="secondary">
                  {[l.city, l.state, l.country].filter(Boolean).join(", ")}
                </Badge>
              ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12">
        <h3 className="text-xl font-semibold mb-4">{t(locale, "gallery_spotlight")}</h3>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {state.media.slice(0, 6).map((m) => (
            <div key={m.id} className="relative group">
              {m.type === "image" ? (
                <img
                  src={m.url || "/placeholder.svg"}
                  alt={m.title || "Gallery image"}
                  className="w-full h-48 object-cover rounded-md"
                />
              ) : (
                <div className="w-full h-48 bg-black rounded-md overflow-hidden">
                  <video className="w-full h-full object-cover" src={m.url} controls />
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="mt-4">
          <Link href={`/${locale}/gallery`}>
            <Button variant="outline">{t(locale, "view_gallery")}</Button>
          </Link>
        </div>
      </section>

      <section id="enquiry" className="bg-muted/40">
        <div className="container mx-auto px-4 py-12">
          <h3 className="text-xl font-semibold mb-2">{t(locale, "enquiry_title")}</h3>
          <p className="text-sm text-muted-foreground mb-6">{t(locale, "enquiry_subtitle")}</p>
          <EnquiryForm locale={locale} />
        </div>
      </section>
    </div>
  )
}
