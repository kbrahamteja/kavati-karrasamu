"use client"

import type React from "react"

import Link from "next/link"
import { usePathname, useParams } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { LanguageSwitcher } from "@/components/language-switcher"
import { ContentProvider } from "@/components/content-provider"
import { AuthProvider, useAuth } from "@/components/auth-provider"
import { ColorThemeProvider } from "@/components/color-theme-provider"
import { ColorPicker } from "@/components/color-picker"
import { Shield, LogIn, LogOut, Menu } from "lucide-react"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { brandName } from "@/lib/brand"
import { t } from "@/lib/i18n"

export default function LocaleLayout({ children }: { children: React.ReactNode }) {
  const params = useParams()
  const locale = (params?.locale as string) || "en"

  return (
    <AuthProvider>
      <ContentProvider>
        <ColorThemeProvider>
          <div
            className="min-h-dvh flex flex-col"
            style={{
              backgroundImage:
                "radial-gradient(1200px 600px at -10% -20%, var(--theme-bg1), transparent 60%), radial-gradient(1000px 500px at 110% 0%, var(--theme-bg2), transparent 60%), linear-gradient(135deg, var(--theme-bg1), var(--theme-bg2))",
              backgroundAttachment: "fixed",
            }}
          >
            <Header locale={locale} />
            <main className="flex-1 pt-16">{children}</main>
            <Footer locale={locale} />
          </div>
        </ColorThemeProvider>
      </ContentProvider>
    </AuthProvider>
  )
}

function Header({ locale }: { locale: string }) {
  const pathname = usePathname()
  const { isAdmin, logout } = useAuth()
  const isAdminRoute = pathname?.includes("/admin")

  const publicNav = [
    { href: `/${locale}`, label: t(locale, "nav_home") },
    { href: `/${locale}/events`, label: t(locale, "nav_events") },
    { href: `/${locale}/gallery`, label: t(locale, "nav_gallery") },
    { href: `/${locale}/contact`, label: t(locale, "nav_contact") },
  ]

  const adminNav = [
    { href: `/${locale}/admin`, label: t(locale, "admin_dashboard") },
    { href: `/${locale}/admin/hero`, label: t(locale, "admin_hero_title") },
    { href: `/${locale}/admin/events`, label: t(locale, "admin_events_title") },
    { href: `/${locale}/admin/gallery`, label: t(locale, "admin_gallery_title") },
    { href: `/${locale}/admin/locations`, label: t(locale, "admin_locations_title") },
    { href: `/${locale}/admin/enquiries`, label: t(locale, "admin_enquiries_title") },
    { href: `/${locale}/admin/settings`, label: t(locale, "admin_settings_title") || "Settings" },
  ]

  const showInlineNav = !isAdminRoute
  const inlineLinks = publicNav

  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center gap-3">
        {/* Mobile/Tablet dynamic menu */}
        <div className="lg:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label={t(locale, "menu")}
                className="inline-flex items-center justify-center rounded-md border px-3 py-2 text-sm hover:bg-muted"
              >
                <Menu className="h-4 w-4" />
                <span className="ml-2 hidden sm:inline">{t(locale, "menu")}</span>
              </button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 p-0">
              <div className="flex h-full flex-col">
                <SheetHeader className="p-4 border-b">
                  <SheetTitle>{brandName(locale)}</SheetTitle>
                </SheetHeader>

                {/* Scrollable area */}
                <div className="flex-1 overflow-y-auto">
                  <nav className="p-4 grid gap-2">
                    {(isAdmin ? adminNav : publicNav).map((n) => (
                      <Link key={n.href} href={n.href} className="rounded-md px-3 py-2 text-sm hover:bg-muted">
                        {n.label}
                      </Link>
                    ))}
                  </nav>
                </div>

                {/* Footer actions in sheet */}
                <div className="border-t p-4 grid gap-2">
                  {!isAdmin ? (
                    <Link href={`/${locale}/admin/login`} className="rounded-md px-3 py-2 text-sm hover:bg-muted">
                      {t(locale, "nav_admin")}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={logout}
                      className="text-left rounded-md px-3 py-2 text-sm hover:bg-muted"
                    >
                      {t(locale, "logout")}
                    </button>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Brand */}
        <Link href={`/${locale}`} className="flex items-center gap-2 font-semibold min-w-0">
          <img
            src="/images/kavati-logo.jpg"
            alt="Kavati Karrasamu Training Society logo"
            className="h-8 w-8 rounded-full border shrink-0"
            style={{ borderColor: "var(--theme-primary)" }}
          />
          <span className="text-lg truncate">{brandName(locale)}</span>
        </Link>

        {/* Inline nav (desktop only) */}
        {showInlineNav && (
          <nav className="ml-2 hidden lg:flex items-center gap-6">
            {inlineLinks.map((n) => {
              const active = pathname === n.href
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  className={cn(
                    "text-sm hover:text-foreground relative",
                    active ? "font-semibold" : "text-muted-foreground",
                  )}
                >
                  <span>{n.label}</span>
                  <span
                    className={cn(
                      "absolute left-0 -bottom-1 h-[2px] w-full rounded",
                      active ? "opacity-100" : "opacity-0",
                    )}
                    style={{ backgroundColor: "var(--theme-primary)" }}
                    aria-hidden
                  />
                </Link>
              )
            })}
          </nav>
        )}

        {/* Right controls */}
        <div className="ml-auto flex items-center gap-1 md:gap-2">
          {/* Language and Theme first */}
          <LanguageSwitcher currentLocale={locale} />
          <ColorPicker />

          {/* Auth actions last (right-most) */}
          {!isAdmin ? (
            <Link href={`/${locale}/admin/login`} className="hidden sm:inline-flex">
              <Button variant="outline" size="sm">
                <LogIn className="h-4 w-4 mr-1" />
                {t(locale, "nav_admin")}
              </Button>
            </Link>
          ) : (
            <>
              {!isAdminRoute && (
                <Link href={`/${locale}/admin`} className="hidden sm:inline-flex">
                  <Button variant="ghost" size="sm">
                    <Shield className="h-4 w-4 mr-2" />
                    {t(locale, "nav_admin")}
                  </Button>
                </Link>
              )}
              <Button variant="outline" size="sm" onClick={logout} className="hidden sm:inline-flex bg-transparent">
                <LogOut className="h-4 w-4 mr-1" />
                {t(locale, "logout")}
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}

function Footer({ locale }: { locale: string }) {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t">
      <div className="container mx-auto px-4 py-8 grid gap-6 sm:grid-cols-3">
        <div>
          <div className="flex items-center gap-2 font-semibold">
            <img
              src="/images/kavati-logo.jpg"
              alt="Kavati Karrasamu Training Society logo"
              className="h-6 w-6 rounded-full border"
              style={{ borderColor: "var(--theme-primary)" }}
            />
            <span>{brandName(locale)}</span>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">{t(locale, "footer_tagline")}</p>
        </div>
        <div>
          <div className="font-medium mb-2">{t(locale, "links_title")}</div>
          <ul className="space-y-1 text-sm">
            <li>
              <Link href={`/${locale}`} className="text-muted-foreground hover:underline">
                {t(locale, "nav_home")}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/events`} className="text-muted-foreground hover:underline">
                {t(locale, "nav_events")}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/gallery`} className="text-muted-foreground hover:underline">
                {t(locale, "nav_gallery")}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/contact`} className="text-muted-foreground hover:underline">
                {t(locale, "nav_contact")}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/terms`} className="text-muted-foreground hover:underline">
                {t(locale, "terms")}
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <div className="font-medium mb-2">{t(locale, "contact_title")}</div>
          <p className="text-sm text-muted-foreground">{t(locale, "enquiry_subtitle")}</p>
          <div className="mt-3">
            <Link href={`/${locale}/contact`}>
              <Button
                size="sm"
                className="transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: "var(--theme-primary)",
                  color: "var(--theme-contrast)",
                  borderColor: "var(--theme-primary)",
                }}
              >
                {t(locale, "contact_title")}
              </Button>
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t py-4 text-center text-xs text-muted-foreground">
        © {year} {brandName(locale)}. {t(locale, "all_rights_reserved")}
      </div>
    </footer>
  )
}
