"use client"

import { useContent } from "@/components/content-provider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { useParams } from "next/navigation"
import { t } from "@/lib/i18n"
import { useState } from "react"

export default function AdminSettingsPage() {
  const { state, updateOrg } = useContent()
  const params = useParams()
  const locale = (params?.locale as string) || "en"

  const [form, setForm] = useState({
    name: state.org.name || "",
    tagline: state.org.tagline || "",
    about: state.org.about || "",
    website: state.org.website || "",
    contactEmail: state.org.contactEmail || "",
    instagram: state.org.socials?.instagram || "",
    facebook: state.org.socials?.facebook || "",
  })

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="text-2xl font-bold">{t(locale, "admin_settings_title") || "Settings"}</h1>
        <p className="text-muted-foreground">
          {t(locale, "admin_settings_subtitle") || "Manage organization details used across the site."}
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>{t(locale, "admin_settings_title") || "Settings"}</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="grid gap-2">
              <Label>{t(locale, "org_name_label") || "Organization Name"}</Label>
              <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="grid gap-2">
              <Label>{t(locale, "tagline_label") || "Tagline"}</Label>
              <Input value={form.tagline} onChange={(e) => setForm({ ...form, tagline: e.target.value })} />
            </div>
          </div>
          <div className="grid gap-2">
            <Label>{t(locale, "about_label") || "About"}</Label>
            <Textarea value={form.about} onChange={(e) => setForm({ ...form, about: e.target.value })} />
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="grid gap-2">
              <Label>{t(locale, "website_label") || "Website"}</Label>
              <Input placeholder="https://your-site.tld" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} />
            </div>
            <div className="grid gap-2">
              <Label>{t(locale, "contact_email_label") || "Contact Email"}</Label>
              <Input type="email" placeholder="you@domain.tld" value={form.contactEmail} onChange={(e) => setForm({ ...form, contactEmail: e.target.value })} />
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="grid gap-2">
              <Label>Instagram</Label>
              <Input placeholder="https://instagram.com/..." value={form.instagram} onChange={(e) => setForm({ ...form, instagram: e.target.value })} />
            </div>
            <div className="grid gap-2">
              <Label>Facebook</Label>
              <Input placeholder="https://facebook.com/..." value={form.facebook} onChange={(e) => setForm({ ...form, facebook: e.target.value })} />
            </div>
          </div>
          <div>
            <Button
              onClick={() => {
                updateOrg({
                  name: form.name.trim(),
                  tagline: form.tagline.trim(),
                  about: form.about.trim(),
                  website: form.website.trim(),
                  contactEmail: form.contactEmail.trim(),
                  socials: { instagram: form.instagram.trim(), facebook: form.facebook.trim() },
                })
              }}
            >
              {t(locale, "save_changes") || "Save changes"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
