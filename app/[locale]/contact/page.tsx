"use client"

import { useParams } from "next/navigation"
import { EnquiryForm } from "@/components/enquiry-form"
import { t } from "@/lib/i18n"

export default function ContactPage() {
  const params = useParams()
  const locale = (params?.locale as string) || "en"

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-2">{t(locale, "enquiry_title")}</h1>
      <p className="text-muted-foreground mb-6">{t(locale, "enquiry_subtitle")}</p>
      <EnquiryForm locale={locale} />
    </div>
  )
}
