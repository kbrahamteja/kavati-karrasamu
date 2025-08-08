"use client"

import { useAuth } from "@/components/auth-provider"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { useRouter, useParams } from "next/navigation"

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
          <CardTitle>Admin Login</CardTitle>
          <CardDescription>Use your admin credentials to access the dashboard.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid gap-4" onSubmit={onSubmit}>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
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
              Login
            </Button>
            {!isAdmin && (
              <p className="mt-1 text-xs text-muted-foreground">
                Demo credentials prefilled. Replace with a proper auth provider later.
              </p>
            )}
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
