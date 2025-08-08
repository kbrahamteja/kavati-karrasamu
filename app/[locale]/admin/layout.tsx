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
      <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
        <aside className="hidden lg:block border rounded-md p-4 h-fit sticky top-4">
          <AdminNav locale={locale} />
        </aside>
        <section>{children}</section>
      </div>
    </div>
  )
}
