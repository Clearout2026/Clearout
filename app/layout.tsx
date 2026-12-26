import type { Metadata, Viewport } from 'next'
import './globals.css'
import CookieBanner from '@/components/CookieBanner'

const SITE_URL = 'https://issadebarras-ch.netlify.app'
const TITLE = 'Issa Débarras - Débarras & Nettoyage à Fribourg'
const DESCRIPTION =
  'Débarras de caves, greniers, appartements et meubles à Fribourg. Nettoyage inclus, tri écologique et devis gratuit sous 24h.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: '%s | Issa Débarras',
  },
  description: DESCRIPTION,
  applicationName: 'Issa Débarras',
  keywords: ['débarras Fribourg', 'nettoyage cave Fribourg', 'débarras appartement Suisse romande', 'évacuation meubles Fribourg', 'débarras écologique'],
  authors: [{ name: 'Issa Débarras Sàrl' }],
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: 'fr_CH',
    url: SITE_URL,
    siteName: 'Issa Débarras',
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: TITLE }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#15803d',
}

const GA_ID = process.env.NEXT_PUBLIC_GA_ID

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr-CH">
      <body className="bg-white text-gray-900">
        <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-white focus:text-green-800 focus:px-4 focus:py-2 focus:rounded-lg focus:font-bold focus:shadow-lg">
          Aller au contenu
        </a>
        {children}
        <CookieBanner gaId={GA_ID} />
      </body>
    </html>
  )
}
