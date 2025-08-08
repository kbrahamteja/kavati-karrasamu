"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { CalendarDays, Images, Inbox, MapPinned, SlidersHorizontal, LayoutDashboard } from 'lucide-react'

export function AdminNav({ locale }: { locale: string }) {
  const pathname = usePathname()
  const items = [
    { href: `/${locale}/admin`, label: "Dashboard", icon: LayoutDashboard },
    { href: `/${locale}/admin/hero`, label: "Hero Slides", icon: SlidersHorizontal },
    { href: `/${locale}/admin/events`, label: "Events", icon: CalendarDays },
    { href: `/${locale}/admin/gallery`, label: "Gallery", icon: Images },
    { href: `/${locale}/admin/locations`, label: "Locations", icon: MapPinned },
    { href: `/${locale}/admin/enquiries`, label: "Enquiries", icon: Inbox },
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
