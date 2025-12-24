import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

// Using Inter as fallback. To use General Sans:
// 1. Add General Sans font files to /public/fonts/
// 2. Import from './fonts' instead
// 3. Replace inter with generalSans below
const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-general-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Ugenix',
  description: 'Engineering maturity. Product-building credibility.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">{children}</body>
    </html>
  )
}

