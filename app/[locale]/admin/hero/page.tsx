"use client"

import { useContent } from "@/components/content-provider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Plus, Trash2 } from 'lucide-react'
import { useState } from "react"
import { UploadButton } from "@/components/upload-button"
import { DropzoneUpload } from "@/components/dropzone-upload"

export default function ManageHero() {
  const { state, addSlide, updateSlide, removeSlide } = useContent()
  const [imageUrl, setImageUrl] = useState("")
  const [title, setTitle] = useState("")
  const [subtitle, setSubtitle] = useState("")
  const [ctaLabel, setCtaLabel] = useState("")
  const [ctaHref, setCtaHref] = useState("")

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="text-2xl font-bold">Hero Slides</h1>
        <p className="text-muted-foreground">Add and arrange slides for the homepage hero section.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Add new slide</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label>Image URL</Label>
            <Input placeholder="https://..." value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} />
            <div className="text-xs text-muted-foreground">Upload or drag an image:</div>
            <div className="grid gap-2 sm:grid-cols-2">
              <UploadButton label="Upload image" accept="image/*" onUploaded={(u) => setImageUrl(u)} />
              <DropzoneUpload
                accept="image/*"
                multiple={false}
                onUploaded={(u) => setImageUrl(u)}
                label="Drag & drop image here"
              />
            </div>
          </div>
          <div className="grid gap-2">
            <Label>Title</Label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div className="grid gap-2">
            <Label>Subtitle</Label>
            <Textarea value={subtitle} onChange={(e) => setSubtitle(e.target.value)} />
          </div>
          <div className="grid sm:grid-cols-2 gap-2">
            <div className="grid gap-2">
              <Label>CTA Label</Label>
              <Input value={ctaLabel} onChange={(e) => setCtaLabel(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label>CTA Link</Label>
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
            Add Slide
          </Button>
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {state.slides.map((s) => (
          <Card key={s.id} className="overflow-hidden">
            <img src={s.imageUrl || "/placeholder.svg"} alt={s.title || "Slide image"} className="w-full h-32 object-cover" />
            <CardContent className="grid gap-2 pt-4">
              <div className="grid gap-2">
                <div className="text-xs text-muted-foreground">Replace via upload or drag an image below</div>
                <div className="grid grid-cols-2 gap-2">
                  <UploadButton
                    label="Upload"
                    accept="image/*"
                    onUploaded={(u) => updateSlide(s.id, { imageUrl: u })}
                  />
                  <DropzoneUpload
                    accept="image/*"
                    multiple={false}
                    onUploaded={(u) => updateSlide(s.id, { imageUrl: u })}
                    label="Drop here to replace"
                  />
                </div>
              </div>
              <Input
                value={s.imageUrl || ""}
                onChange={(e) => updateSlide(s.id, { imageUrl: e.target.value })}
                placeholder="Image URL"
              />
              <Input
                value={s.title || ""}
                onChange={(e) => updateSlide(s.id, { title: e.target.value })}
                placeholder="Title"
              />
              <Textarea
                value={s.subtitle || ""}
                onChange={(e) => updateSlide(s.id, { subtitle: e.target.value })}
                placeholder="Subtitle"
              />
              <div className="grid grid-cols-2 gap-2">
                <Input
                  value={s.ctaLabel || ""}
                  onChange={(e) => updateSlide(s.id, { ctaLabel: e.target.value })}
                  placeholder="CTA Label"
                />
                <Input
                  value={s.ctaHref || ""}
                  onChange={(e) => updateSlide(s.id, { ctaHref: e.target.value })}
                  placeholder="CTA Link"
                />
              </div>
              <Button variant="destructive" onClick={() => removeSlide(s.id)}>
                <Trash2 className="h-4 w-4 mr-1" />
                Remove
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
