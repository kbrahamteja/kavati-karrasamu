"use client"

import { useContent } from "@/components/content-provider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CalendarDays, Images, Inbox, MapPinned, SlidersHorizontal } from 'lucide-react'
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useParams } from "next/navigation"

export default function AdminDashboard() {
  const { state } = useContent()
  const params = useParams()
  const locale = (params?.locale as string) || "en"

  const stats = [
    { label: "Slides", value: state.slides.length, icon: SlidersHorizontal, href: `/${locale}/admin/hero` },
    { label: "Events", value: state.events.length, icon: CalendarDays, href: `/${locale}/admin/events` },
    { label: "Media", value: state.media.length, icon: Images, href: `/${locale}/admin/gallery` },
    { label: "Enquiries", value: state.enquiries.length, icon: Inbox, href: `/${locale}/admin/enquiries` },
    { label: "Locations", value: state.locations.length, icon: MapPinned, href: `/${locale}/admin/locations` },
  ]

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <p className="text-muted-foreground">Manage content for Kavati Karrasamu.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((s) => (
          <Card key={s.label}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{s.label}</CardTitle>
              <s.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent className="flex items-end justify-between">
              <div className="text-2xl font-bold">{s.value}</div>
              <Link href={s.href}>
                <Button variant="outline" size="sm">Manage</Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
