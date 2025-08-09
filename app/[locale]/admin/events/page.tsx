"use client"

import { useContent } from "@/components/content-provider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Trash2 } from "lucide-react"
import { useState } from "react"
import { DropzoneUpload } from "@/components/dropzone-upload"
import { useParams } from "next/navigation"
import { t } from "@/lib/i18n"

function OrDivider() {
  return (
    <div className="relative my-2">
      <div className="h-px w-full bg-border" />
      <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-background px-2 text-[10px] text-muted-foreground">
        {"or"}
      </span>
    </div>
  )
}

export default function ManageEvents() {
  const { state, addEvent, updateEvent, removeEvent } = useContent()
  const params = useParams()
  const locale = (params?.locale as string) || "en"

  const [form, setForm] = useState({
    title: "",
    date: "",
    location: "",
    city: "",
    state: "",
    country: "",
    imageUrl: "",
    description: "",
    isPublished: true,
  })

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="text-2xl font-bold">{t(locale, "admin_events_title")}</h1>
        <p className="text-muted-foreground">{t(locale, "admin_events_subtitle")}</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t(locale, "add_event_button")}</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label>{t(locale, "title_label")}</Label>
            <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          </div>
          <div className="grid gap-2">
            <Label>{t(locale, "date_time_label")}</Label>
            <Input
              type="datetime-local"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />
          </div>
          <div className="grid gap-2">
            <Label>{t(locale, "image_url_label")}</Label>
            <Input
              placeholder="https://..."
              value={form.imageUrl}
              onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
            />
            <OrDivider />
            <DropzoneUpload
              accept="image/*"
              multiple={false}
              onUploaded={(u) => setForm({ ...form, imageUrl: u })}
              className="h-auto"
              label={t(locale, "drop_label")}
            />
          </div>
          <div className="grid sm:grid-cols-3 gap-2">
            <div className="grid gap-2">
              <Label>{t(locale, "location_text_label")}</Label>
              <Input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
            </div>
            <div className="grid gap-2">
              <Label>{t(locale, "city_label")}</Label>
              <Input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
            </div>
            <div className="grid gap-2">
              <Label>{t(locale, "state_label")}</Label>
              <Input value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} />
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-2">
            <div className="grid gap-2">
              <Label>{t(locale, "country_label")}</Label>
              <Input value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} />
            </div>
            <div className="flex items-center gap-2 mt-6">
              <Switch checked={form.isPublished} onCheckedChange={(v) => setForm({ ...form, isPublished: v })} />
              <span className="text-sm">{t(locale, "published_label")}</span>
            </div>
          </div>
          <div className="grid gap-2">
            <Label>{t(locale, "description_label")}</Label>
            <Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>
          <Button
            onClick={() => {
              if (!form.title || !form.date) return
              addEvent(form)
              setForm({
                title: "",
                date: "",
                location: "",
                city: "",
                state: "",
                country: "",
                imageUrl: "",
                description: "",
                isPublished: true,
              })
            }}
          >
            {t(locale, "add_event_button")}
          </Button>
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {state.events
          .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
          .map((ev) => (
            <Card key={ev.id} className="overflow-hidden">
              {ev.imageUrl ? (
                <img src={ev.imageUrl || "/placeholder.svg"} alt={ev.title} className="w-full h-32 object-cover" />
              ) : (
                <img src="/placeholder.svg?height=128&width=640" alt={ev.title} className="w-full h-32 object-cover" />
              )}
              <CardContent className="grid gap-3 pt-4">
                <div className="grid gap-2">
                  <Label className="text-xs text-muted-foreground">{t(locale, "replace_image")}</Label>
                  <DropzoneUpload
                    accept="image/*"
                    multiple={false}
                    onUploaded={(u) => updateEvent(ev.id, { imageUrl: u })}
                    className="h-auto"
                    label={t(locale, "drop_label_replace")}
                  />
                </div>
                <Input
                  value={ev.imageUrl || ""}
                  onChange={(e) => updateEvent(ev.id, { imageUrl: e.target.value })}
                  placeholder={t(locale, "image_url_label")}
                />
                <Input
                  value={ev.title}
                  onChange={(e) => updateEvent(ev.id, { title: e.target.value })}
                  placeholder={t(locale, "title_label")}
                />
                <Input
                  type="datetime-local"
                  value={ev.date.slice(0, 16)}
                  onChange={(e) => updateEvent(ev.id, { date: e.target.value })}
                />
                <Input
                  value={ev.location || ""}
                  onChange={(e) => updateEvent(ev.id, { location: e.target.value })}
                  placeholder={t(locale, "location_text_label")}
                />
                <div className="grid grid-cols-3 gap-2">
                  <Input
                    value={ev.city || ""}
                    onChange={(e) => updateEvent(ev.id, { city: e.target.value })}
                    placeholder={t(locale, "city_label")}
                  />
                  <Input
                    value={ev.state || ""}
                    onChange={(e) => updateEvent(ev.id, { state: e.target.value })}
                    placeholder={t(locale, "state_label")}
                  />
                  <Input
                    value={ev.country || ""}
                    onChange={(e) => updateEvent(ev.id, { country: e.target.value })}
                    placeholder={t(locale, "country_label")}
                  />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">{t(locale, "published_inline")}</span>
                  <input
                    aria-label={t(locale, "published_inline")}
                    type="checkbox"
                    checked={!!ev.isPublished}
                    onChange={(e) => updateEvent(ev.id, { isPublished: e.target.checked })}
                  />
                </div>
                <Textarea
                  value={ev.description || ""}
                  onChange={(e) => updateEvent(ev.id, { description: e.target.value })}
                  placeholder={t(locale, "description_label")}
                />
                <Button variant="destructive" onClick={() => removeEvent(ev.id)}>
                  <Trash2 className="h-4 w-4 mr-1" />
                  {t(locale, "delete")}
                </Button>
              </CardContent>
            </Card>
          ))}
      </div>
    </div>
  )
}
