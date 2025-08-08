"use client"

import { useContent } from "@/components/content-provider"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Trash2 } from 'lucide-react'
import { useState } from "react"
import { useParams } from "next/navigation"
import { t } from "@/lib/i18n"

export default function ManageLocations() {
  const { state, addLocation, updateLocation, removeLocation } = useContent()
  const [form, setForm] = useState({ city: "", state: "", country: "", active: true })
  const params = useParams()
  const locale = (params?.locale as string) || "en"

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="text-2xl font-bold">{t(locale, "admin_locations_title")}</h1>
        <p className="text-muted-foreground">{t(locale, "admin_locations_subtitle")}</p>
      </div>

      <Card>
        <CardContent className="grid gap-4 pt-6">
          <div className="grid sm:grid-cols-3 gap-2">
            <div className="grid gap-2">
              <Label>{t(locale, "city_label")}</Label>
              <Input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
            </div>
            <div className="grid gap-2">
              <Label>{t(locale, "state_label")}</Label>
              <Input value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} />
            </div>
            <div className="grid gap-2">
              <Label>{t(locale, "country_label")}</Label>
              <Input value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Switch checked={form.active} onCheckedChange={(v) => setForm({ ...form, active: v })} />
            <span className="text-sm">{t(locale, "active_label")}</span>
          </div>
          <Button
            onClick={() => {
              if (!form.country) return
              addLocation(form)
              setForm({ city: "", state: "", country: "", active: true })
            }}
          >
            {t(locale, "add_location_button")}
          </Button>
        </CardContent>
      </Card>

      <div className="grid gap-4">
        {state.locations.map((l) => (
          <Card key={l.id}>
            <CardContent className="pt-6 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-center">
              <div className="grid gap-2 sm:grid-cols-3">
                <Input
                  value={l.city || ""}
                  placeholder={t(locale, "city_label")}
                  onChange={(e) => updateLocation(l.id, { city: e.target.value })}
                />
                <Input
                  value={l.state || ""}
                  placeholder={t(locale, "state_label")}
                  onChange={(e) => updateLocation(l.id, { state: e.target.value })}
                />
                <Input
                  value={l.country || ""}
                  placeholder={t(locale, "country_label")}
                  onChange={(e) => updateLocation(l.id, { country: e.target.value })}
                />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">{t(locale, "active_label")}</span>
                <input
                  aria-label={t(locale, "active_label")}
                  type="checkbox"
                  checked={l.active}
                  onChange={(e) => updateLocation(l.id, { active: e.target.checked })}
                />
                <Button variant="destructive" size="sm" onClick={() => removeLocation(l.id)}>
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
