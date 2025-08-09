const BASE = process.env.NEXT_PUBLIC_SITE_URL || "https://v0-kavati-karasamu-website.vercel.app"

// Optional segment head to set per-locale og:url explicitly, which helps scrapers like WhatsApp.
export default function Head({ params }: { params: { locale: string } }) {
  const locale = params?.locale || "en"
  const url = `${BASE}/${locale}`

  return (
    <>
      <meta property="og:url" content={url} />
      <link rel="alternate" hrefLang={locale} href={url} />
    </>
  )
}
