"use client"

import { useContent } from "@/components/content-provider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Trash2 } from 'lucide-react'
import { useState } from "react"
import { UploadButton } from "@/components/upload-button"
import { DropzoneUpload } from "@/components/dropzone-upload"

export default function ManageGallery() {
  const { state, addMedia, removeMedia } = useContent()
  const [type, setType] = useState<"image" | "video" | "instagram">("image")
  const [url, setUrl] = useState("")
  const [title, setTitle] = useState("")

  async function deleteFromBlob(maybeUrl: string) {
    try {
      if (!maybeUrl.includes("blob.vercel-storage.com")) return
      await fetch("/api/blob/delete", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url: maybeUrl }) })
    } catch {}
  }

  const showUploader = type === "image" || type === "video"
  const urlLabel =
    type === "image" ? "Image URL" : type === "video" ? "Video URL" : "Instagram Post/Reel URL"

  const acceptForType = type === "image" ? "image/*" : type === "video" ? "video/*" : "image/*,video/*"

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="text-2xl font-bold">Gallery</h1>
        <p className="text-muted-foreground">Upload or link images, videos, or Instagram posts.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Add media</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-2 sm:grid-cols-3">
            <div className="grid gap-2">
              <Label>Type</Label>
              <Select value={type} onValueChange={(v) => setType(v as any)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="image">Image</SelectItem>
                  <SelectItem value="video">Video</SelectItem>
                  <SelectItem value="instagram">Instagram</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="sm:col-span-2 grid gap-2">
              <Label>Title (optional)</Label>
              <Input value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-2">
            <Label>{urlLabel}</Label>
            <Input placeholder="https://..." value={url} onChange={(e) => setUrl(e.target.value)} />
            {showUploader && (
              <>
                <div className="text-xs text-muted-foreground">Upload or drag files:</div>
                <div className="grid gap-2 sm:grid-cols-2">
                  <UploadButton
                    label={`Upload ${type}`}
                    accept={acceptForType}
                    onUploaded={(u) => {
                      if (!title) {
                        // if no title typed, use the file name — Dropzone will handle that too
                      }
                      setUrl(u)
                    }}
                  />
                  <DropzoneUpload
                    accept={acceptForType}
                    multiple={true}
                    onUploaded={(u, file) => {
                      // For drag & drop, add each uploaded file immediately
                      addMedia({
                        type,
                        url: u,
                        title: title || file.name,
                      })
                    }}
                    label="Drag & drop files here to add"
                  />
                </div>
              </>
            )}
            {type === "instagram" && (
              <p className="text-xs text-muted-foreground">
                Paste a public Instagram Post or Reel URL, e.g. https://www.instagram.com/reel/xxxxx/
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
            Add Media
          </Button>
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {state.media.map((m) => (
          <Card key={m.id} className="overflow-hidden">
            {m.type === "image" ? (
              <img src={m.url || "/placeholder.svg"} alt={m.title || "Image"} className="w-full h-40 object-cover" />
            ) : m.type === "video" ? (
              <video className="w-full h-40 object-cover" src={m.url} controls />
            ) : (
              <div className="w-full h-40 flex items-center justify-center text-xs text-muted-foreground">
                Instagram: {m.url}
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
                Delete
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
