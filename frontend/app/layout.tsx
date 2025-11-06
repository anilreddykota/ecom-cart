import './globals.css'
import { Metadata, Viewport } from 'next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { Analytics } from '@vercel/analytics/react'
import Footer from '@/components/Footer'
import Navbar from '@/components/Navbar'

export const metadata: Metadata = {
  metadataBase: new URL('https://nexora.fashion'),
  title: {
    default: 'Nexora.fashion - Elevate Your Style',
    template: '%s | Nexora.fashion'
  },
  description: 'Discover trendy and sustainable fashion at Nexora.fashion. Shop the latest collections of clothing, accessories, and more.',
  keywords: [
    'fashion', 'trendy clothing', 'sustainable fashion',
    'online shopping', 'modern fashion', 'designer clothes',
    'fashion accessories', 'style inspiration', 'luxury fashion',
    'contemporary fashion', 'fashion trends', 'clothing store'
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://nexora.fashion',
    siteName: 'Nexora.fashion',
    title: 'Nexora.fashion - Elevate Your Style',
    description: 'Discover trendy and sustainable fashion at Nexora.fashion. Shop the latest collections of clothing, accessories, and more.',
    images: [{
      url: '/og-image.jpg',
      width: 1200,
      height: 630,
      alt: 'Highway Delite Experiences'
    }]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nexora.fashion',
    description: 'Discover trendy and sustainable fashion at Nexora.fashion',
    images: ['/twitter-card.jpg']
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    }
  }
}

export const viewport: Viewport = {
  themeColor: '#7C3AED',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Nexora.fashion" />
      </head>
      <body className="bg-white min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
        <SpeedInsights />
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'ClothingStore',
              name: 'Nexora.fashion',
              description: 'Discover trendy and sustainable fashion at Nexora.fashion',
              url: 'https://nexora.fashion',
              logo: 'https://nexora.fashion/logo.png',
              contactPoint: {
                '@type': 'ContactPoint',
                contactType: 'customer service'
              },
              sameAs: [
                'https://instagram.com/nexora.fashion',
                'https://twitter.com/nexora_fashion',
                'https://pinterest.com/nexorafashion'
              ],
              priceRange: '$$',
              address: {
                '@type': 'PostalAddress',
                addressCountry: 'US'
              },
              openingHoursSpecification: {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
                opens: '00:00',
                closes: '23:59'
              }
            })
          }}
        />
      </body>
    </html>
  )
}