"use client"

import Link from "next/link"
import { usePathname, useParams } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { LanguageSwitcher } from "@/components/language-switcher"
import { ContentProvider } from "@/components/content-provider"
import { AuthProvider, useAuth } from "@/components/auth-provider"
import { ColorThemeProvider } from "@/components/color-theme-provider"
import { ColorPicker } from "@/components/color-picker"
import { Shield, LogIn, LogOut } from 'lucide-react'
import { brandName } from "@/lib/brand"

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
            <main className="flex-1">{children}</main>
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

  const nav = [
    { href: `/${locale}`, label: "Home" },
    { href: `/${locale}/events`, label: "Events" },
    { href: `/${locale}/gallery`, label: "Gallery" },
    { href: `/${locale}/contact`, label: "Contact" },
  ]

  return (
    <header className="w-full border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-4 h-16 flex items-center gap-3">
        <Link href={`/${locale}`} className="flex items-center gap-2 font-semibold">
          <img
            src="/images/kavati-logo.jpg"
            alt="Kavati Karrasamu Training Society logo"
            className="h-8 w-8 rounded-full border"
            style={{ borderColor: "var(--theme-primary)" }}
          />
          <span className="text-lg">{brandName(locale)}</span>
        </Link>
        <nav className="ml-2 hidden md:flex items-center gap-6">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={cn(
                "text-sm hover:text-foreground relative",
                pathname === n.href ? "font-semibold" : "text-muted-foreground"
              )}
            >
              <span>{n.label}</span>
              <span
                className={cn(
                  "absolute left-0 -bottom-1 h-[2px] w-full rounded",
                  pathname === n.href ? "opacity-100" : "opacity-0"
                )}
                style={{ backgroundColor: "var(--theme-primary)" }}
                aria-hidden
              />
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <LanguageSwitcher currentLocale={locale} />
          <ColorPicker />
          {!isAdmin ? (
            <Link href={`/${locale}/admin/login`} className="hidden sm:inline-flex">
              <Button variant="outline" size="sm">
                <LogIn className="h-4 w-4 mr-1" />
                Admin
              </Button>
            </Link>
          ) : (
            <>
              <Link href={`/${locale}/admin`}>
                <Button variant="ghost" size="sm">
                  <Shield className="h-4 w-4 mr-2" />
                  Admin
                </Button>
              </Link>
              <Button variant="outline" size="sm" onClick={logout}>
                <LogOut className="h-4 w-4 mr-1" />
                Logout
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
          <p className="mt-2 text-sm text-muted-foreground">
            Promoting and teaching the traditional Silambam martial art.
          </p>
        </div>
        <div>
          <div className="font-medium mb-2">Links</div>
          <ul className="space-y-1 text-sm">
            <li>
              <Link href={`/${locale}`} className="text-muted-foreground hover:underline">
                Home
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/events`} className="text-muted-foreground hover:underline">
                Events
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/gallery`} className="text-muted-foreground hover:underline">
                Gallery
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/contact`} className="text-muted-foreground hover:underline">
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <div className="font-medium mb-2">Contact</div>
          <p className="text-sm text-muted-foreground">
            India: +91 86391 46040 (Kavati Venkat)
            <br />
            USA: +1 (210) 454 6860 (Brahmateja)
          </p>
        </div>
      </div>
      <div className="border-t py-4 text-center text-xs text-muted-foreground">
        © {year} {brandName(locale)}. All rights reserved.
      </div>
    </footer>
  )
}
