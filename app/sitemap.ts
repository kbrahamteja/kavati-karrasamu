import type { MetadataRoute } from "next"

const BASE = process.env.NEXT_PUBLIC_SITE_URL || "https://v0-kavati-karasamu-website.vercel.app"

const locales = ["en", "en-au", "es", "de", "fr", "hi", "kn", "ta", "te"] as const
const staticPaths = ["", "events", "gallery", "contact", "terms"]

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const urls: MetadataRoute.Sitemap = []

  for (const locale of locales) {
    for (const path of staticPaths) {
      const url = [BASE, locale, path].filter(Boolean).join("/").replace(/\/+$/, "")
      urls.push({
        url,
        lastModified: now,
        changeFrequency: "weekly",
        priority: path === "" ? 1 : 0.6,
      })
    }
  }

  return urls
}
