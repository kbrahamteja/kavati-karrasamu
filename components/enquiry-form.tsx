"use client"

import { useState } from "react"
import { useContent } from "@/components/content-provider"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { t } from "@/lib/i18n"
import { Card, CardContent } from "@/components/ui/card"

export function EnquiryForm({ locale }: { locale: string }) {
  const { addEnquiry } = useContent()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [message, setMessage] = useState("")
  const [sent, setSent] = useState(false)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!name || !email || !message) return
    try {
      await addEnquiry({ name, email, phone, message })
      setName("")
      setEmail("")
      setPhone("")
      setMessage("")
      setSent(true)
      setTimeout(() => setSent(false), 2500)
    } catch {
      // Already handled optimistically
      setSent(true)
      setTimeout(() => setSent(false), 2500)
    }
  }

  return (
    <div className="max-w-xl">
      <Card
        className="border-2 shadow-sm bg-white/85 backdrop-blur"
        style={{ borderColor: "var(--theme-primary)" }}
      >
        <CardContent className="p-6">
          <form className="grid gap-4" onSubmit={submit} aria-label="Enquiry form">
            <div className="grid gap-2">
              <Label htmlFor="name">{t(locale, "name")}</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="bg-white/90"
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-2">
              <div className="grid gap-2">
                <Label htmlFor="email">{t(locale, "email")}</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-white/90"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="phone">{t(locale, "phone")}</Label>
                <Input
                  id="phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="bg-white/90"
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="message">{t(locale, "message")}</Label>
              <Textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                className="bg-white/90 min-h-28"
              />
            </div>
            <div className="flex items-center gap-3">
              <Button
                type="submit"
                className="transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: "var(--theme-primary)",
                  color: "var(--theme-contrast)",
                  borderColor: "var(--theme-primary)",
                }}
              >
                {t(locale, "send_enquiry")}
              </Button>
              {sent && (
                <span
                  className="text-xs px-2 py-1 rounded-md"
                  style={{
                    backgroundColor: "var(--theme-bg2)",
                    color: "#0a0a0a",
                  }}
                  aria-live="polite"
                >
                  {t(locale, "enquiry_sent")}
                </span>
              )}
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
