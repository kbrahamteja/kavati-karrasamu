"use client"

import { useContent } from "@/components/content-provider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Trash2 } from "lucide-react"
import { useMemo, useState } from "react"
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

type Filter = "all" | "image" | "video" | "instagram"

export default function ManageGallery() {
  const { state, addMedia, removeMedia } = useContent()
  const params = useParams()
  const locale = (params?.locale as string) || "en"

  const [type, setType] = useState<"image" | "video" | "instagram">("image")
  const [url, setUrl] = useState("")
  const [title, setTitle] = useState("")
  const [filter, setFilter] = useState<Filter>("all")

  async function deleteFromBlob(maybeUrl: string) {
    try {
      if (!maybeUrl.includes("blob.vercel-storage.com")) return
      await fetch("/api/blob/delete", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: maybeUrl }),
      })
    } catch {}
  }

  const showUploader = type === "image" || type === "video"
  const urlLabel =
    type === "image"
      ? t(locale, "image_label") + " URL"
      : type === "video"
        ? t(locale, "video_label") + " URL"
        : t(locale, "instagram_label") + " URL"

  const acceptForType = type === "image" ? "image/*" : type === "video" ? "video/*" : "image/*,video/*"

  const filtered = useMemo(() => {
    if (filter === "all") return state.media
    return state.media.filter((m) => m.type === filter)
  }, [state.media, filter])

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="text-2xl font-bold">{t(locale, "admin_gallery_title")}</h1>
        <p className="text-muted-foreground">{t(locale, "admin_gallery_subtitle")}</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>{t(locale, "add_media")}</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-2 sm:grid-cols-3">
            <div className="grid gap-2">
              <Label>{t(locale, "type_label")}</Label>
              <Select value={type} onValueChange={(v) => setType(v as any)}>
                <SelectTrigger>
                  <SelectValue placeholder={t(locale, "type_label")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="image">{t(locale, "image_label")}</SelectItem>
                  <SelectItem value="video">{t(locale, "video_label")}</SelectItem>
                  <SelectItem value="instagram">{t(locale, "instagram_label")}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="sm:col-span-2 grid gap-2">
              <Label>{t(locale, "title_optional_label")}</Label>
              <Input value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-2">
            <Label>{urlLabel}</Label>
            <Input placeholder="https://..." value={url} onChange={(e) => setUrl(e.target.value)} />
            {showUploader && (
              <>
                <OrDivider />
                <DropzoneUpload
                  accept={acceptForType}
                  multiple={true}
                  onUploaded={(u, file) => {
                    addMedia({
                      type,
                      url: u,
                      title: title || file.name,
                    })
                  }}
                  label={t(locale, "drop_label")}
                  className="h-auto"
                />
              </>
            )}
            {type === "instagram" && (
              <p className="text-xs text-muted-foreground">
                {"Paste a public Instagram Post or Reel URL, e.g. https://www.instagram.com/reel/xxxxx/"}
              </p>
            )}
          </div>

          <Button
            onClick={() => {
              if (!url) return
              addMedia({ type, url, title })
              setUrl("")
              setTitle("")
            }}
          >
            {t(locale, "add_media_button")}
          </Button>
        </CardContent>
      </Card>

      {/* Filter bar for categories */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm text-muted-foreground">{"Filter:"}</span>
        <Button size="sm" variant={filter === "all" ? "default" : "outline"} onClick={() => setFilter("all")}>
          All
        </Button>
        <Button size="sm" variant={filter === "image" ? "default" : "outline"} onClick={() => setFilter("image")}>
          Images
        </Button>
        <Button size="sm" variant={filter === "video" ? "default" : "outline"} onClick={() => setFilter("video")}>
          Videos
        </Button>
        <Button
          size="sm"
          variant={filter === "instagram" ? "default" : "outline"}
          onClick={() => setFilter("instagram")}
        >
          Instagram
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((m) => (
          <Card key={m.id} className="overflow-hidden">
            <div className="flex items-center justify-between px-6 pt-4">
              <Badge variant="secondary" className="text-[10px]">
                {m.type.toUpperCase()}
              </Badge>
            </div>
            {m.type === "image" ? (
              <img src={m.url || "/placeholder.svg"} alt={m.title || "Image"} className="w-full h-40 object-cover" />
            ) : m.type === "video" ? (
              <video className="w-full h-40 object-cover" src={m.url} controls />
            ) : (
              <div className="w-full h-40 flex items-center justify-center text-xs text-muted-foreground px-4 text-center">
                {"Instagram URL:"} <br /> {m.url}
              </div>
            )}
            <CardContent className="pt-4 flex items-center justify-between">
              <div className="text-sm truncate">{m.title || "-"}</div>
              <Button
                variant="destructive"
                size="sm"
                onClick={async () => {
                  await deleteFromBlob(m.url)
                  removeMedia(m.id)
                }}
              >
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
