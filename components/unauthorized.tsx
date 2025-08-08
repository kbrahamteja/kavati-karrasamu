"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ShieldAlert, Lock, LogIn, Home } from 'lucide-react'
import { t } from "@/lib/i18n"

type Props = {
  loginHref: string
  homeHref?: string
  locale: string
  title?: string
  description?: string
}

export function UnauthorizedPage({
  loginHref,
  homeHref = "/en",
  locale,
  title,
  description,
}: Props) {
  const ttl = title || t(locale, "unauthorized_title")
  const desc = description || t(locale, "unauthorized_desc")
  return (
    <div className="mx-auto grid max-w-5xl gap-8 px-4 py-12 lg:grid-cols-[1.1fr_0.9fr]">
      <Card
        className="border-2 bg-white/85 backdrop-blur"
        style={{ borderColor: "var(--theme-primary)" }}
      >
        <CardContent className="p-6">
          <div className="flex items-start gap-3">
            <div
              className="rounded-md p-2"
              style={{ backgroundColor: "var(--theme-bg2)" }}
              aria-hidden
            >
              <ShieldAlert className="h-5 w-5" style={{ color: "var(--theme-primary)" }} />
            </div>
            <div className="grid gap-2">
              <h1 className="text-2xl font-bold">{ttl}</h1>
              <p className="text-muted-foreground">{desc}</p>
              <ul className="mt-2 grid gap-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Lock className="h-4 w-4" aria-hidden />
                  <span>{"Admin-only dashboard, content editing, and media uploads are protected."}</span>
                </li>
              </ul>

              <div className="mt-4 flex flex-wrap gap-2">
                <Link href={loginHref}>
                  <Button
                    className="transition-opacity hover:opacity-90"
                    style={{
                      backgroundColor: "var(--theme-primary)",
                      color: "var(--theme-contrast)",
                      borderColor: "var(--theme-primary)",
                    }}
                  >
                    <LogIn className="h-4 w-4 mr-2" />
                    {t(locale, "go_to_login")}
                  </Button>
                </Link>
                <Link href={homeHref}>
                  <Button variant="outline">
                    <Home className="h-4 w-4 mr-2" />
                    {t(locale, "return_home")}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="relative hidden overflow-hidden rounded-xl border bg-white/60 shadow-sm lg:block">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(1000px 500px at -10% -10%, var(--theme-bg1), transparent 60%), radial-gradient(800px 400px at 120% -10%, var(--theme-bg2), transparent 60%)",
          }}
          aria-hidden
        />
        <div className="relative grid h-full place-items-center p-8">
          <div className="flex flex-col items-center text-center">
            <div
              className="mb-4 grid size-16 place-items-center rounded-2xl border bg-white/80"
              style={{ borderColor: "var(--theme-primary)" }}
            >
              <Lock className="h-7 w-7" style={{ color: "var(--theme-primary)" }} aria-hidden />
            </div>
            <div className="text-lg font-medium">{"Kavati Karrasamu Admin"}</div>
            <p className="mt-1 max-w-sm text-sm text-muted-foreground">
              {"Secure content management for slides, events, media, and enquiries."}
            </p>
            <img
              src={"/placeholder.svg?height=140&width=240&query=secure%20login%20illustration"}
              alt={"Decorative: secure login illustration"}
              className="mt-6 h-36 w-auto opacity-90"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
