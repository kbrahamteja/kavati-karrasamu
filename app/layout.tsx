import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import './globals.css'

const TITLE = 'Kavati Karrasamu — Silambam Martial Arts Training'
const DESCRIPTION =
  'Kavati Karrasamu Training Society promotes and teaches Silambam, the traditional Indian martial art. Classes, workshops, and events in India and abroad.'
const KEYWORDS = [
  'Silambam',
  'Karrasamu',
  'Kavati Karrasamu',
  'martial arts',
  'Indian martial arts',
  'India',
  'Tamil Nadu',
  'Telugu',
  'stick fighting',
  'traditional martial art',
  'weapons training',
  'self defense',
  'Silambam India',
  'Silambam Chennai',
  'Silambam classes',
  'Silambam training',
  'martial arts India',
  'silambattam',
  'kalari',
  'kalari payattu',
  'sports',
  'competition',
  'workshops',
  'culture',
  'heritage',
]

export const metadata: Metadata = {
  title: {
    default: TITLE,
    template: '%s | Kavati Karrasamu',
  },
  description: DESCRIPTION,
  keywords: KEYWORDS,
  applicationName: 'Kavati Karrasamu',
  generator: 'v0.dev',
  // Let Next create canonical and hreflang alternates for our locales
  alternates: {
    canonical: '/',
    languages: {
      'en': '/en',
      'ta': '/ta',
      'te': '/te',
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      maxImagePreview: 'large',
      maxSnippet: -1,
      maxVideoPreview: -1,
    },
  },
  openGraph: {
    type: 'website',
    title: TITLE,
    description: DESCRIPTION,
    url: '/',
    siteName: 'Kavati Karrasamu',
    images: [
      {
        url: '/images/kavati-logo.jpg',
        width: 512,
        height: 512,
        alt: 'Kavati Karrasamu',
      },
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/images/kavati-logo.jpg'],
  },
  icons: {
    icon: '/images/kavati-logo.jpg',
    shortcut: '/images/kavati-logo.jpg',
    apple: '/images/kavati-logo.jpg',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  // JSON-LD structured data for Organization and Website
  const jsonLdOrg = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Kavati Karrasamu Training Society',
    url: '/',
    logo: '/images/kavati-logo.jpg',
    sameAs: [
      'https://www.instagram.com/', // update to real profiles if available
      'https://www.facebook.com/',
    ],
    areaServed: ['IN', 'US'],
  }
  const jsonLdWeb = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Kavati Karrasamu',
    url: '/',
    potentialAction: {
      '@type': 'SearchAction',
      target: '/en?search={search_term_string}',
      'query-input': 'required name=search_term_string',
    },
  }

  return (
    <html lang="en">
      <head>
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrg) }}
        />
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWeb) }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
