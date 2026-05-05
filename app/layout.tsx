import type { Metadata, Viewport } from 'next'
import { Geist, Fraunces } from 'next/font/google'
import './globals.css'

const _geist = Geist({ subsets: ['latin'] })
const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Tailark · Warm — SYR landing-page bake-off',
  description: 'AI-powered relationship support. Navigate conflicts with empathy, build understanding, and strengthen your bond with your partner.',
  keywords: ['relationship', 'couples therapy', 'AI mediator', 'communication', 'conflict resolution'],
  authors: [{ name: 'SYR Team' }],
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: 'Tailark · Warm — SYR landing-page bake-off',
    description: 'AI-powered relationship support for couples',
    type: 'website',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={fraunces.variable}>
      <body className="font-sans antialiased bg-background">
        {children}
      </body>
    </html>
  )
}
