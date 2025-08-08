"use client"

import { useContent } from "@/components/content-provider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Trash2 } from 'lucide-react'
import { useState } from "react"
import { UploadButton } from "@/components/upload-button"

export default function ManageEvents() {
  const { state, addEvent, updateEvent, removeEvent } = useContent()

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
        <h1 className="text-2xl font-bold">Events</h1>
        <p className="text-muted-foreground">Create and manage events.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Add new event</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label>Title</Label>
            <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          </div>
          <div className="grid gap-2">
            <Label>Date & Time</Label>
            <Input
              type="datetime-local"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />
          </div>
          <div className="grid gap-2">
            <Label>Image URL</Label>
            <Input placeholder="https://..." value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} />
            <div className="text-xs text-muted-foreground">Or upload an image:</div>
            <UploadButton label="Upload image" accept="image/*" onUploaded={(u) => setForm({ ...form, imageUrl: u })} />
          </div>
          <div className="grid sm:grid-cols-3 gap-2">
            <div className="grid gap-2">
              <Label>Location (text)</Label>
              <Input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
            </div>
            <div className="grid gap-2">
              <Label>City</Label>
              <Input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
            </div>
            <div className="grid gap-2">
              <Label>State</Label>
              <Input value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} />
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-2">
            <div className="grid gap-2">
              <Label>Country</Label>
              <Input value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} />
            </div>
            <div className="flex items-center gap-2 mt-6">
              <Switch checked={form.isPublished} onCheckedChange={(v) => setForm({ ...form, isPublished: v })} />
              <span className="text-sm">Published</span>
            </div>
          </div>
          <div className="grid gap-2">
            <Label>Description</Label>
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
            Add Event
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
                <img
                  src="/placeholder.svg?height=128&width=640"
                  alt={ev.title}
                  className="w-full h-32 object-cover"
                />
              )}
              <CardContent className="grid gap-2 pt-4">
                <div className="flex items-center gap-2">
                  <Input
                    value={ev.imageUrl || ""}
                    onChange={(e) => updateEvent(ev.id, { imageUrl: e.target.value })}
                    placeholder="Image URL"
                  />
                  <UploadButton
                    label="Replace"
                    accept="image/*"
                    onUploaded={(u) => updateEvent(ev.id, { imageUrl: u })}
                  />
                </div>
                <Input value={ev.title} onChange={(e) => updateEvent(ev.id, { title: e.target.value })} />
                <Input
                  type="datetime-local"
                  value={ev.date.slice(0, 16)}
                  onChange={(e) => updateEvent(ev.id, { date: e.target.value })}
                />
                <Input value={ev.location || ""} onChange={(e) => updateEvent(ev.id, { location: e.target.value })} placeholder="Location" />
                <div className="grid grid-cols-3 gap-2">
                  <Input value={ev.city || ""} onChange={(e) => updateEvent(ev.id, { city: e.target.value })} placeholder="City" />
                  <Input value={ev.state || ""} onChange={(e) => updateEvent(ev.id, { state: e.target.value })} placeholder="State" />
                  <Input value={ev.country || ""} onChange={(e) => updateEvent(ev.id, { country: e.target.value })} placeholder="Country" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">Published</span>
                  <input
                    aria-label="Published"
                    type="checkbox"
                    checked={!!ev.isPublished}
                    onChange={(e) => updateEvent(ev.id, { isPublished: e.target.checked })}
                  />
                </div>
                <Textarea
                  value={ev.description || ""}
                  onChange={(e) => updateEvent(ev.id, { description: e.target.value })}
                  placeholder="Description"
                />
                <Button variant="destructive" onClick={() => removeEvent(ev.id)}>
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
