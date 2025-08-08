"use client"

import { useContent } from "@/components/content-provider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CalendarDays, Images, Inbox, MapPinned, SlidersHorizontal } from 'lucide-react'
import { useParams } from "next/navigation"
import { t } from "@/lib/i18n"
import Link from "next/link"

export default function AdminDashboard() {
  const { state } = useContent()
  const params = useParams()
  const locale = (params?.locale as string) || "en"

  const tiles = [
    { key: "slides", label: t(locale, "slides"), value: state.slides.length, icon: SlidersHorizontal, href: `/${locale}/admin/hero` },
    { key: "events", label: t(locale, "events"), value: state.events.length, icon: CalendarDays, href: `/${locale}/admin/events` },
    { key: "media", label: t(locale, "media"), value: state.media.length, icon: Images, href: `/${locale}/admin/gallery` },
    { key: "enquiries", label: t(locale, "enquiries_label"), value: state.enquiries.length, icon: Inbox, href: `/${locale}/admin/enquiries` },
    { key: "locations", label: t(locale, "locations"), value: state.locations.length, icon: MapPinned, href: `/${locale}/admin/locations` },
  ]

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="text-2xl font-bold">{t(locale, "admin_dashboard")}</h1>
        <p className="text-muted-foreground">{t(locale, "admin_manage_content_desc")}</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tiles.map((s) => (
          <Link
            key={s.key}
            href={s.href}
            className="group block h-full focus:outline-none"
            aria-label={`${s.label}`}
          >
            <Card className="h-full transition hover:shadow-md group-focus:ring-2 group-focus:ring-ring group-focus:ring-offset-2">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{s.label}</CardTitle>
                <s.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent className="flex items-end justify-between">
                <div className="text-2xl font-bold">{s.value}</div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
