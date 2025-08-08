"use client"

import { useEffect } from "react"
import { useContent } from "@/components/content-provider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check, Trash2 } from 'lucide-react'
import { useParams } from "next/navigation"
import { t } from "@/lib/i18n"

export default function ManageEnquiries() {
  const { state, markEnquiryHandled, removeEnquiry, reloadEnquiries } = useContent()
  const params = useParams()
  const locale = (params?.locale as string) || "en"

  useEffect(() => {
    void reloadEnquiries()
  }, [reloadEnquiries])

  useEffect(() => {
    const onFocus = () => void reloadEnquiries()
    const onVisibility = () => {
      if (document.visibilityState === "visible") {
        void reloadEnquiries()
      }
    }
    window.addEventListener("focus", onFocus)
    document.addEventListener("visibilitychange", onVisibility)
    return () => {
      window.removeEventListener("focus", onFocus)
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [reloadEnquiries])

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="text-2xl font-bold">{t(locale, "admin_enquiries_title")}</h1>
        <p className="text-muted-foreground">{t(locale, "admin_enquiries_subtitle")}</p>
      </div>
      <div className="grid gap-4">
        {state.enquiries.length === 0 && <p className="text-muted-foreground">{t(locale, "no_enquiries")}</p>}
        {state.enquiries
          .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
          .map((q) => (
            <Card key={q.id}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0">
                <CardTitle className="text-base">{q.name} • {q.email}{q.phone ? ` • ${q.phone}` : ""}</CardTitle>
                <div className="text-xs text-muted-foreground">{new Date(q.createdAt).toLocaleString()}</div>
              </CardHeader>
              <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="text-sm">{q.message}</div>
                <div className="flex items-center gap-2">
                  {!q.handled && (
                    <Button size="sm" onClick={() => markEnquiryHandled(q.id)}>
                      <Check className="h-4 w-4 mr-1" />
                      {t(locale, "mark_handled")}
                    </Button>
                  )}
                  <Button size="sm" variant="destructive" onClick={() => removeEnquiry(q.id)}>
                    <Trash2 className="h-4 w-4 mr-1" />
                    {t(locale, "delete")}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
      </div>
    </div>
  )
}
