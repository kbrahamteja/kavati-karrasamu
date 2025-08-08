"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { CalendarDays, Images, Inbox, MapPinned, SlidersHorizontal, LayoutDashboard, Settings } from 'lucide-react'
import { t } from "@/lib/i18n"

export function AdminNav({ locale }: { locale: string }) {
  const pathname = usePathname()
  const items = [
    { href: `/${locale}/admin`, label: t(locale, "admin_dashboard"), icon: LayoutDashboard },
    { href: `/${locale}/admin/hero`, label: t(locale, "admin_hero_title"), icon: SlidersHorizontal },
    { href: `/${locale}/admin/events`, label: t(locale, "admin_events_title"), icon: CalendarDays },
    { href: `/${locale}/admin/gallery`, label: t(locale, "admin_gallery_title"), icon: Images },
    { href: `/${locale}/admin/locations`, label: t(locale, "admin_locations_title"), icon: MapPinned },
    { href: `/${locale}/admin/enquiries`, label: t(locale, "admin_enquiries_title"), icon: Inbox },
    { href: `/${locale}/admin/settings`, label: t(locale, "admin_settings_title") || "Settings", icon: Settings },
  ]
  return (
    <nav className="grid gap-1">
      {items.map((it) => {
        const active = pathname === it.href
        const Icon = it.icon
        return (
          <Link
            key={it.href}
            href={it.href}
            className={cn(
              "flex items-center gap-2 px-3 py-2 rounded-md text-sm hover:bg-muted",
              active ? "bg-muted font-medium" : "text-muted-foreground"
            )}
          >
            <Icon className="h-4 w-4" />
            {it.label}
          </Link>
        )
      })}
    </nav>
  )
}
