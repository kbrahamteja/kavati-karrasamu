"use client"

import Link from "next/link"
import { useParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { t } from "@/lib/i18n"
import { useContent } from "@/components/content-provider"
import { brandName } from "@/lib/brand"

export default function TermsPage() {
  const params = useParams()
  const locale = (params?.locale as string) || "en"
  const { state } = useContent()
  const org = state.org

  const website = org.website && org.website.trim().length > 0 ? org.website : null
  const email = org.contactEmail && org.contactEmail.trim().length > 0 ? org.contactEmail : null

  return (
    <div className="container mx-auto px-4 py-10">
      <Card className="border-2 bg-white/85 backdrop-blur" style={{ borderColor: "var(--theme-primary)" }}>
        <CardHeader>
          <CardTitle>{t(locale, "terms_title")}</CardTitle>
        </CardHeader>
        <CardContent className="prose max-w-none text-sm sm:text-base">
          <p>{t(locale, "terms_body")}</p>
          <ul className="list-disc pl-6 mt-3 text-muted-foreground">
            {email && (
              <li>
                <span>{"For permissions or commercial use requests, email "}</span>
                <a href={`mailto:${email}`} className="underline">{email}</a>
                <span>{"."}</span>
              </li>
            )}
            {website && (
              <li>
                <span>{"Official website: "}</span>
                <a href={website} target="_blank" rel="noopener noreferrer" className="underline">{website}</a>
              </li>
            )}
            <li>
              <span>{"Alternatively, reach out via our "}</span>
              <Link href={`/${locale}/contact`} className="underline">{t(locale, "contact_title")}</Link>
              <span>{" page."}</span>
            </li>
            <li>
              <strong>{brandName(locale)}</strong>
              <span>{" reserves all rights to site content including text, images, video, and branding."}</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}
