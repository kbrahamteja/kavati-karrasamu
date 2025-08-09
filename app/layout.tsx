import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "./globals.css"

const BASE = process.env.NEXT_PUBLIC_SITE_URL || "https://v0-kavati-karasamu-website.vercel.app"

const TITLE = "Kavati Karrasamu — Silambam Martial Arts Training"
const DESCRIPTION =
  "Kavati Karrasamu Training Society promotes and teaches Silambam, the traditional Indian martial art. Classes, workshops, and events in India and abroad."
const KEYWORDS = [
  "Silambam",
  "Karrasamu",
  "Kavati Karrasamu",
  "martial arts",
  "Indian martial arts",
  "India",
  "Tamil Nadu",
  "Telugu",
  "stick fighting",
  "traditional martial art",
  "self defense",
  "Silambam India",
  "Silambam Chennai",
  "Silambam classes",
  "Silambam training",
  "martial arts India",
  "silambattam",
  "kalari",
  "kalari payattu",
  "sports",
  "competition",
  "workshops",
  "culture",
  "heritage",
]

export const metadata: Metadata = {
  metadataBase: new URL(BASE),
  title: { default: TITLE, template: "%s | Kavati Karrasamu" },
  description: DESCRIPTION,
  keywords: KEYWORDS,
  applicationName: "Kavati Karrasamu",
  generator: "v0.dev",
  alternates: {
    canonical: "/",
    languages: {
      en: "/en",
      "en-AU": "/en-au",
      es: "/es",
      de: "/de",
      fr: "/fr",
      hi: "/hi",
      kn: "/kn",
      ta: "/ta",
      te: "/te",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, maxImagePreview: "large", maxSnippet: -1, maxVideoPreview: -1 },
  },
  openGraph: {
    type: "website",
    title: TITLE,
    description: DESCRIPTION,
    url: BASE,
    siteName: "Kavati Karrasamu",
    images: [
      {
        url: "/og/og-image.png",
        width: 1200,
        height: 630,
        alt: "Kavati Karrasamu",
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og/og-image.png"],
  },
  icons: { icon: "/images/kavati-logo.jpg", shortcut: "/images/kavati-logo.jpg", apple: "/images/kavati-logo.jpg" },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLdOrg = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Kavati Karrasamu Training Society",
    url: "/",
    logo: "/images/kavati-logo.jpg",
    sameAs: ["https://www.instagram.com/", "https://www.facebook.com/"],
    areaServed: ["IN", "US"],
  }
  const jsonLdWeb = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Kavati Karrasamu",
    url: "/",
    potentialAction: {
      "@type": "SearchAction",
      target: "/en?search={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  }

  return (
    <html lang="en">
      <head>
        <style>{`
html { font-family: ${GeistSans.style.fontFamily}; --font-sans: ${GeistSans.variable}; --font-mono: ${GeistMono.variable}; }
        `}</style>
        {/* Explicit OG/Twitter tags for robust sharing previews */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        {/* Default og:url points to site root; per-locale og:url is set in app/[locale]/head.tsx */}
        <meta property="og:url" content={BASE} />
        <meta property="og:site_name" content="Kavati Karrasamu" />
        <meta property="og:image" content={`${BASE}/og/og-image.png`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Kavati Karrasamu" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <meta name="twitter:image" content={`${BASE}/og/og-image.png`} />
        <link rel="canonical" href={BASE} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrg) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWeb) }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
