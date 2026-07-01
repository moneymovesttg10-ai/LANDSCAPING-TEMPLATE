import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'

const inter = Inter({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
})

const playfair = Playfair_Display({
  variable: '--font-heading',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: "Ali's Landscaping LLC | Professional Lawn Care Service — Philadelphia, PA",
  description:
    "Woman-owned lawn care and landscaping company serving Philadelphia. Mowing, aeration, mulching, landscape design, and more. Licensed & insured — open 24 hours. 5.0 stars · 21 reviews.",
  keywords:
    'landscaping Philadelphia, lawn care Philadelphia, mowing, aeration, fertilization, mulch, pavers, landscape design, junk removal, Ali Landscaping',
  generator: 'v0.app',
  icons: {
    icon: '/icon.svg',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#10b981',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
