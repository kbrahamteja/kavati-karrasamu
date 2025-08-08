"use client"

import { useParams } from "next/navigation"
import { useContent } from "@/components/content-provider"
import { t } from "@/lib/i18n"
import { InstagramEmbed } from "@/components/instagram-embed"

export default function GalleryPage() {
  const params = useParams()
  const locale = (params?.locale as string) || "en"
  const { state } = useContent()
  const media = state.media

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-6">{t(locale, "gallery")}</h1>
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {media.length === 0 && <p className="text-muted-foreground">{t(locale, "no_media")}</p>}
        {media.map((m) => (
          <div key={m.id} className="group rounded-md overflow-hidden border bg-background">
            {m.type === "image" ? (
              <img src={m.url || "/placeholder.svg"} alt={m.title || "Gallery image"} className="w-full h-48 object-cover" />
            ) : m.type === "video" ? (
              <video className="w-full h-48 object-cover" src={m.url} controls />
            ) : (
              <div className="w-full aspect-[4/5] bg-white">
                <InstagramEmbed url={m.url} />
              </div>
            )}
            {m.title && <div className="p-2 text-sm">{m.title}</div>}
          </div>
        ))}
      </div>
    </div>
  )
}
