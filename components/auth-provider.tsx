"use client"

import { createContext, useContext, useEffect, useMemo, useState } from "react"

type AuthContextType = {
  isAdmin: boolean
  login: (email: string, password: string) => Promise<boolean>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAdmin, setIsAdmin] = useState(false)

  // Hydrate from server session cookie
  useEffect(() => {
    ;(async () => {
      try {
        const res = await fetch("/api/auth/session", { cache: "no-store" })
        const data = (await res.json()) as { isAdmin: boolean }
        setIsAdmin(!!data.isAdmin)
      } catch {
        setIsAdmin(false)
      }
    })()
  }, [])

  const value = useMemo<AuthContextType>(() => {
    return {
      isAdmin,
      async login(email: string, password: string) {
        try {
          const res = await fetch("/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
          })
          if (!res.ok) return false
          setIsAdmin(true)
          return true
        } catch {
          return false
        }
      },
      async logout() {
        try {
          await fetch("/api/auth/logout", { method: "DELETE" })
        } catch {}
        setIsAdmin(false)
      },
    }
  }, [isAdmin])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within AuthProvider")
  return ctx
}
