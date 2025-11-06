import { Metadata } from 'next'

const defaultKeywords = [
  'vibe commerce',
  'online shopping',
  'electronics',
  'fashion',
  'accessories',
  'e-commerce',
  'online store',
  'shopping cart',
  'digital products',
  'online checkout',
  'web store',
  'retail',
  'online retail',
  'shopping',
  'marketplace'
]

export const defaultMetadata: Metadata = {
  title: {
    default: 'Vibe Commerce - Online Shopping Made Easy',
    template: '%s | Vibe Commerce'
  },
  description: 'Shop the latest products with ease on Vibe Commerce. Find great deals on electronics, accessories, and more with our simple shopping experience.',
  keywords: defaultKeywords,
  metadataBase: new URL('http://localhost:3000'),
  openGraph: {
    type: 'website',
    title: 'Vibe Commerce - Online Shopping Made Easy',
    description: 'Shop the latest products with ease on Vibe Commerce. Find great deals on electronics, accessories, and more with our simple shopping experience.',
    siteName: 'Vibe Commerce',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Vibe Commerce - Online Shopping Made Easy'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vibe Commerce - Online Shopping Made Easy',
    description: 'Shop the latest products with ease on Vibe Commerce. Find great deals on electronics, accessories, and more with our simple shopping experience.',
    images: ['/twitter-image.jpg']
  },
  robots: {
    index: false,
    follow: false,
  }
}