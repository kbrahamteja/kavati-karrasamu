"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/components/auth-provider"
import { AdminNav } from "@/components/admin-nav"
import Link from "next/link"
import { useParams, usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Menu } from 'lucide-react'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { isAdmin } = useAuth()
  const params = useParams()
  const pathname = usePathname() || ""
  const locale = (params?.locale as string) || "en"
  const [open, setOpen] = useState(false)

  // IMPORTANT: Hooks are above any conditional returns.
  useEffect(() => {
    // Close the menu whenever the route changes.
    setOpen(false)
  }, [pathname])

  const isLoginRoute = pathname.endsWith("/admin/login")

  if (isLoginRoute) {
    return <div className="container mx-auto px-4 py-10">{children}</div>
  }

  if (!isAdmin) {
    return (
      <div className="container mx-auto px-4 py-10">
        <div className="max-w-lg">
          <h1 className="text-2xl font-bold mb-2">Unauthorized</h1>
          <p className="text-muted-foreground mb-4">You need to log in as admin to access this page.</p>
          <Link href={`/${locale}/admin/login`}>
            <Button>Go to Login</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Mobile/Tablet top bar with slide-over menu */}
      <div className="mb-4 flex items-center justify-between lg:hidden">
        <h1 className="text-lg font-semibold">Admin</h1>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="sm" aria-label="Open admin menu">
              <Menu className="h-4 w-4 mr-2" />
              Menu
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-80 p-0 z-[60]">
            <SheetHeader className="p-4 border-b">
              <SheetTitle>Admin Menu</SheetTitle>
            </SheetHeader>
            <div className="p-4">
              <AdminNav locale={locale} />
            </div>
          </SheetContent>
        </Sheet>
      </div>

      <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block border rounded-md p-4 h-fit sticky top-4">
          <AdminNav locale={locale} />
        </aside>

        {/* Main content */}
        <section>{children}</section>
      </div>
    </div>
  )
}
