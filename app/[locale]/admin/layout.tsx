"use client"

import { useAuth } from "@/components/auth-provider"
import { AdminNav } from "@/components/admin-nav"
import { useParams, usePathname } from "next/navigation"
import { UnauthorizedPage } from "@/components/unauthorized"
import { t } from "@/lib/i18n"

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { isAdmin } = useAuth()
  const params = useParams()
  const pathname = usePathname() || ""
  const locale = (params?.locale as string) || "en"

  const isLoginRoute = pathname.endsWith("/admin/login")

  if (isLoginRoute) {
    return <div className="container mx-auto px-4 py-10">{children}</div>
  }

  if (!isAdmin) {
    return (
      <div className="container mx-auto px-4 py-10">
        <UnauthorizedPage
          locale={locale}
          loginHref={`/${locale}/admin/login`}
          homeHref={`/${locale}`}
          title={t(locale, "unauthorized_title")}
          description={t(locale, "unauthorized_desc")}
        />
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="grid gap-6 md:grid-cols-[240px_1fr]">
        <aside
          className="hidden md:block border rounded-md bg-white/70 backdrop-blur sticky top-16 max-h-[calc(100vh-5rem)] overflow-y-auto"
          aria-label="Admin navigation"
        >
          <div className="p-3">
            <AdminNav locale={locale} />
          </div>
        </aside>
        <section>{children}</section>
      </div>
    </div>
  )
}
