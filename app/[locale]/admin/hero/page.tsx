"use client"

import { useContent } from "@/components/content-provider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Plus, Trash2 } from "lucide-react"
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

export default function ManageHero() {
  const { state, addSlide, updateSlide, removeSlide } = useContent()
  const [imageUrl, setImageUrl] = useState("")
  const [title, setTitle] = useState("")
  const [subtitle, setSubtitle] = useState("")
  const [ctaLabel, setCtaLabel] = useState("")
  const [ctaHref, setCtaHref] = useState("")
  const params = useParams()
  const locale = (params?.locale as string) || "en"

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="text-2xl font-bold">{t(locale, "admin_hero_title")}</h1>
        <p className="text-muted-foreground">{t(locale, "admin_hero_subtitle")}</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>{t(locale, "add_new_slide")}</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label>{t(locale, "image_url_label")}</Label>
            <Input placeholder="https://..." value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} />
            <OrDivider />
            <DropzoneUpload
              accept="image/*"
              multiple={false}
              onUploaded={(u) => setImageUrl(u)}
              className="h-auto"
              label={t(locale, "drop_label")}
            />
          </div>
          <div className="grid gap-2">
            <Label>{t(locale, "title_label")}</Label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div className="grid gap-2">
            <Label>{t(locale, "subtitle_label")}</Label>
            <Textarea value={subtitle} onChange={(e) => setSubtitle(e.target.value)} />
          </div>
          <div className="grid sm:grid-cols-2 gap-2">
            <div className="grid gap-2">
              <Label>{t(locale, "cta_label_label")}</Label>
              <Input value={ctaLabel} onChange={(e) => setCtaLabel(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label>{t(locale, "cta_link_label")}</Label>
              <Input placeholder="/en#enquiry" value={ctaHref} onChange={(e) => setCtaHref(e.target.value)} />
            </div>
          </div>
          <Button
            onClick={() => {
              if (!imageUrl) return
              addSlide({ imageUrl, title, subtitle, ctaLabel, ctaHref })
              setImageUrl("")
              setTitle("")
              setSubtitle("")
              setCtaLabel("")
              setCtaHref("")
            }}
          >
            <Plus className="h-4 w-4 mr-1" />
            {t(locale, "add_slide_button")}
          </Button>
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {state.slides.map((s) => (
          <Card key={s.id} className="overflow-hidden">
            <img
              src={s.imageUrl || "/placeholder.svg"}
              alt={s.title || "Slide image"}
              className="w-full h-32 object-cover"
            />
            <CardContent className="grid gap-3 pt-4">
              <div className="grid gap-2">
                <Label className="text-xs text-muted-foreground">{t(locale, "replace_image")}</Label>
                <DropzoneUpload
                  accept="image/*"
                  multiple={false}
                  onUploaded={(u) => updateSlide(s.id, { imageUrl: u })}
                  className="h-auto"
                  label={t(locale, "drop_label_replace")}
                />
              </div>
              <Input
                value={s.imageUrl || ""}
                onChange={(e) => updateSlide(s.id, { imageUrl: e.target.value })}
                placeholder={t(locale, "image_url_label")}
              />
              <Input
                value={s.title || ""}
                onChange={(e) => updateSlide(s.id, { title: e.target.value })}
                placeholder={t(locale, "title_label")}
              />
              <Textarea
                value={s.subtitle || ""}
                onChange={(e) => updateSlide(s.id, { subtitle: e.target.value })}
                placeholder={t(locale, "subtitle_label")}
              />
              <div className="grid grid-cols-2 gap-2">
                <Input
                  value={s.ctaLabel || ""}
                  onChange={(e) => updateSlide(s.id, { ctaLabel: e.target.value })}
                  placeholder={t(locale, "cta_label_label")}
                />
                <Input
                  value={s.ctaHref || ""}
                  onChange={(e) => updateSlide(s.id, { ctaHref: e.target.value })}
                  placeholder={t(locale, "cta_link_label")}
                />
              </div>
              <Button variant="destructive" onClick={() => removeSlide(s.id)}>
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
