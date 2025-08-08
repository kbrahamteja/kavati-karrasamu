"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { cn } from "@/lib/utils"
import { waitForApiReady } from "@/lib/Next.js"

type Props = {
  accept?: string // e.g. "image/*", "video/*", "image/*,video/*"
  multiple?: boolean
  onUploaded: (url: string, file: File) => void // called once per uploaded file
  label?: string
  className?: string
  maxSizeMB?: number
  access?: "public" | "private"
}

const IMAGE_EXTS = new Set(["jpg", "jpeg", "png", "webp", "gif", "svg", "bmp", "tiff", "avif", "heic", "heif"])
const VIDEO_EXTS = new Set(["mp4", "mov", "webm", "m4v", "avi", "mkv", "mpg", "mpeg"])

export function DropzoneUpload({
  accept = "image/*,video/*",
  multiple = true,
  onUploaded,
  label = "Drag & drop files here, or click to select",
  className,
  maxSizeMB = 50,
  access = "public",
}: Props) {
  const [dragging, setDragging] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [progressText, setProgressText] = useState<string | null>(null)
  const [status, setStatus] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement | null>(null)

  // Ping API once on mount so you see /api/health in Network immediately
  useEffect(() => {
    ;(async () => {
      setStatus("Checking API…")
      const ok = await waitForApiReady()
      setStatus(ok ? "API ready" : "API check timed out, continuing…")
    })()
  }, [])

  const acceptList = useMemo(
    () =>
      accept
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    [accept]
  )

  const acceptsByExt = useCallback(
    (ext: string) => {
      ext = ext.toLowerCase()
      if (acceptList.includes("*/*")) return true
      const wantsImage = acceptList.some((r) => r === "image/*")
      const wantsVideo = acceptList.some((r) => r === "video/*")
      if (wantsImage && IMAGE_EXTS.has(ext)) return true
      if (wantsVideo && VIDEO_EXTS.has(ext)) return true
      if (acceptList.some((r) => r.startsWith("image/")) && IMAGE_EXTS.has(ext)) return true
      if (acceptList.some((r) => r.startsWith("video/")) && VIDEO_EXTS.has(ext)) return true
      return false
    },
    [acceptList]
  )

  const acceptsFile = useCallback(
    (file: File) => {
      if (acceptList.length === 0) return true
      if (file.type) {
        return acceptList.some((rule) => {
          if (rule === "*/*") return true
          if (rule.endsWith("/*")) {
            const prefix = rule.slice(0, -2)
            return file.type.startsWith(prefix)
          }
          return file.type === rule
        })
      }
      const name = file.name || ""
      const ext = name.includes(".") ? name.split(".").pop() || "" : ""
      if (!ext) return false
      return acceptsByExt(ext)
    },
    [acceptList, acceptsByExt]
  )

  async function uploadOne(file: File) {
    const maxBytes = maxSizeMB * 1024 * 1024
    if (file.size > maxBytes) throw new Error(`File too large. Max ${maxSizeMB}MB`)

    setStatus("Uploading…")
    // Minimal wait in case a new tab just opened
    await waitForApiReady({ timeoutMs: 1200, intervalMs: 180 })

    const form = new FormData()
    form.append("file", file)
    form.append("access", access)
    const res = await fetch("/api/blob/upload", { method: "POST", body: form, cache: "no-store" })
    const txt = await res.text()
    if (!res.ok) {
      try {
        const j = JSON.parse(txt)
        throw new Error(j?.error || `Upload failed (${res.status})`)
      } catch {
        throw new Error(`Upload failed (${res.status})`)
      }
    }
    const data = JSON.parse(txt) as { url: string }
    if (!data?.url) throw new Error("Upload did not return URL")
    return data.url
  }

  async function processFiles(files: File[]) {
    if (files.length === 0) {
      setError("No supported files found.")
      return
    }
    setError(null)
    setBusy(true)
    try {
      if (!multiple && files.length > 1) files = [files[0]!]
      for (let i = 0; i < files.length; i++) {
        setProgressText(`Uploading ${i + 1} of ${files.length}…`)
        const url = await uploadOne(files[i]!)
        onUploaded(url, files[i]!)
      }
      setProgressText(null)
      setStatus("Done")
    } catch (e: any) {
      setError(e?.message || "Upload failed")
    } finally {
      setBusy(false)
      setDragging(false)
    }
  }

  async function handleFilesList(fileList: FileList | null) {
    if (!fileList || fileList.length === 0) {
      setError("No files received. Tip: Drag a file from your computer, not a link from another tab.")
      return
    }
    setStatus(`Processing ${fileList.length} file(s)…`)
    const files = Array.from(fileList).filter(acceptsFile)
    await processFiles(files)
  }

  function extractFilesFromItems(items: DataTransferItemList | null): File[] {
    if (!items || items.length === 0) return []
    const out: File[] = []
    for (let i = 0; i < items.length; i++) {
      const it = items[i]
      if (!it) continue
      if (it.kind === "file") {
        const f = it.getAsFile()
        if (f) out.push(f)
      }
    }
    return out
  }

  function onDragOver(e: React.DragEvent) {
    e.preventDefault()
    e.stopPropagation()
    try {
      e.dataTransfer.dropEffect = "copy"
    } catch {}
    if (!dragging) setDragging(true)
  }
  function onDragLeave(e: React.DragEvent) {
    e.preventDefault()
    e.stopPropagation()
    setDragging(false)
  }
  function onDrop(e: React.DragEvent) {
    e.preventDefault()
    e.stopPropagation()
    setDragging(false)
    setStatus(`Files dropped (items: ${e.dataTransfer?.items?.length || 0}, files: ${e.dataTransfer?.files?.length || 0})`)
    const fromItems = extractFilesFromItems(e.dataTransfer.items)
    if (fromItems.length > 0) {
      void processFiles(fromItems.filter(acceptsFile))
      return
    }
    void handleFilesList(e.dataTransfer.files)
  }

  function onClickChoose() {
    inputRef.current?.click()
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault()
      onClickChoose()
    }
  }

  return (
    <div
      className={cn(
        "block rounded-md border-2 border-dashed p-4 text-center cursor-pointer transition-colors",
        "bg-white/70 backdrop-blur",
        dragging ? "ring-2" : "",
        className
      )}
      style={{ borderColor: dragging ? "var(--theme-primary)" : "var(--border)" }}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
      role="button"
      aria-label="File upload dropzone"
      tabIndex={0}
      onKeyDown={onKeyDown}
      onClick={onClickChoose}
    >
      <input
        ref={inputRef}
        type="file"
        className="hidden"
        accept={accept}
        multiple={multiple}
        onChange={(e) => {
          void handleFilesList(e.target.files)
          // reset to allow selecting the same file again
          e.currentTarget.value = ""
        }}
      />
      <div className="text-sm">
        <span className="font-medium" style={{ color: "var(--theme-primary)" }}>
          {busy ? progressText || "Uploading…" : label}
        </span>
        <div className="mt-1 text-xs text-muted-foreground">
          Accepted: {acceptList.join(", ") || "any"} • Max {maxSizeMB}MB per file
        </div>
        <div className="mt-2 text-xs">
          <span
            className="inline-flex items-center gap-1 px-2 py-1 rounded-md border"
            style={{ borderColor: "var(--theme-primary)", color: "var(--theme-primary)" }}
          >
            Click or press Enter to choose files
          </span>
        </div>
        <div className="mt-1 text-[11px] text-muted-foreground">
          Tip: Drag a file from your computer. Dropping a link from another tab won{"'"}t upload.
        </div>
        {status && <div className="mt-1 text-[11px] text-muted-foreground">Status: {status}</div>}
      </div>
      {error && <div className="mt-2 text-xs text-red-600">{error}</div>}
    </div>
  )
}
