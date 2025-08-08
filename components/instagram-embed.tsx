"use client"

import { useEffect, useRef } from "react"

declare global {
  interface Window {
    instgrm?: { Embeds?: { process?(): void } }
  }
}

export function InstagramEmbed({ url }: { url: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!url) return
    let scriptAdded = false

    function render() {
      try {
        if (window.instgrm && window.instgrm.Embeds && typeof window.instgrm.Embeds.process === "function") {
          window.instgrm.Embeds.process()
        }
      } catch {}
    }

    // inject script once
    if (!document.querySelector('script[src="https://www.instagram.com/embed.js"]')) {
      const s = document.createElement("script")
      s.async = true
      s.src = "https://www.instagram.com/embed.js"
      s.onload = () => render()
      document.body.appendChild(s)
      scriptAdded = true
    } else {
      render()
    }

    return () => {
      // no cleanup needed; script can remain
      if (scriptAdded) {
        // keep script cached for other embeds
      }
    }
  }, [url])

  return (
    <div ref={ref} className="w-full">
      <blockquote
        className="instagram-media"
        data-instgrm-permalink={url}
        data-instgrm-version="14"
        style={{ background: "#fff", border: 0, margin: 0, padding: 0, width: "100%" }}
      >
        <a href={url} target="_blank" rel="noreferrer">{"View on Instagram"}</a>
      </blockquote>
    </div>
  )
}
