"use client"

import { useAuth } from "@/components/auth-provider"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { t } from "@/lib/i18n"

export default function AdminLoginPage() {
  const { login, isAdmin } = useAuth()
  const [email, setEmail] = useState("admin@kavati.org")
  const [password, setPassword] = useState("Kavati#2025")
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()
  const params = useParams()
  const locale = (params?.locale as string) || "en"

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const ok = await login(email, password)
    if (!ok) {
      setError("Invalid credentials.")
    } else {
      router.push(`/${locale}/admin`)
    }
  }

  return (
    <div className="max-w-md mx-auto">
      <Card className="border-2 bg-white/85" style={{ borderColor: "var(--theme-primary)" }}>
        <CardHeader>
          <CardTitle>{t(locale, "admin_login_title")}</CardTitle>
          <CardDescription>{t(locale, "admin_login_desc")}</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid gap-4" onSubmit={onSubmit}>
            <div className="grid gap-2">
              <Label htmlFor="email">{t(locale, "email")}</Label>
              <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">{t(locale, "password")}</Label>
              <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            {error && <p className="text-sm text-red-600">{error}</p>}
            <Button
              type="submit"
              className="transition-opacity hover:opacity-90"
              style={{
                backgroundColor: "var(--theme-primary)",
                color: "var(--theme-contrast)",
                borderColor: "var(--theme-primary)",
              }}
            >
              {t(locale, "login_button")}
            </Button>
            {!isAdmin && (
              <p className="mt-1 text-xs text-muted-foreground">
                {t(locale, "login_hint")}
              </p>
            )}
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
