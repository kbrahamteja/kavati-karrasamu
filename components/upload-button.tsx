"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Loader2, UploadCloud, XCircle } from 'lucide-react'
import { waitForApiReady } from "@/lib/next-lite"

type Props = {
  label?: string
  accept?: string
  onUploaded: (url: string) => void
  access?: "public" | "private"
  className?: string
}

export function UploadButton({ label = "Upload", accept, onUploaded, access = "public", className }: Props) {
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [fileName, setFileName] = useState<string | null>(null)

  async function handleFile(file: File) {
    setError(null)
    setUploading(true)
    setFileName(file.name)
    try {
      // Ensure API routes are ready in new tabs before first call
      await waitForApiReady()

      const form = new FormData()
      form.append("file", file)
      form.append("access", access)
      const res = await fetch("/api/blob/upload", { method: "POST", body: form, cache: "no-store" })
      const text = await res.text() // Read once
      if (!res.ok) {
        let msg = "Upload failed"
        try {
          const data = JSON.parse(text)
          msg = data?.error || msg
        } catch {}
        throw new Error(msg)
      }
      let data: any = {}
      try {
        data = JSON.parse(text)
      } catch {}
      if (!data?.url) throw new Error("Upload did not return a URL")
      onUploaded(data.url)
    } catch (e: any) {
      setError(e?.message || "Upload failed")
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className={className}>
      <Label className="sr-only">{label}</Label>
      <div className="flex items-center gap-2">
        <label className="inline-flex">
          <input
            type="file"
            accept={accept}
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0]
              if (f) void handleFile(f)
              // reset the input so selecting the same file again will trigger change
              e.currentTarget.value = ""
            }}
          />
          <Button type="button" variant="secondary" disabled={uploading}>
            {uploading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <UploadCloud className="h-4 w-4 mr-2" />}
            {uploading ? "Uploading…" : label}
          </Button>
        </label>
        {fileName && <span className="text-xs text-muted-foreground truncate max-w-[220px]">{fileName}</span>}
      </div>
      {error && (
        <div className="mt-1 flex items-center gap-1 text-xs text-red-600">
          <XCircle className="h-3.5 w-3.5" />
          <span>{error}</span>
        </div>
      )}
    </div>
  )
}
