import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Syne, Space_Grotesk } from 'next/font/google'
import './globals.css'

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  weight: ['400', '500', '600', '700', '800'],
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  weight: ['300', '400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: 'Mouad Grich — Graphic Designer & Visual Artist',
  description:
    'Portfolio of Mouad Grich, a graphic designer and visual artist from Marrakech, Morocco. Sports posters, brand campaigns, and cultural visuals that stop the scroll.',
  generator: 'v0.app',
  openGraph: {
    title: 'Mouad Grich — Graphic Designer & Visual Artist',
    description:
      'Sports posters, brand campaigns, and cultural visuals from Marrakech, Morocco.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark light',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#faf9f7' },
    { media: '(prefers-color-scheme: dark)', color: '#141210' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${syne.variable} ${spaceGrotesk.variable} antialiased grain`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
