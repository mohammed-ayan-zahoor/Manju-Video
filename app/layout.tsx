import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Manju Video — Photography & Videography',
    template: '%s | Manju Video',
  },
  description: 'Manju Video offers professional photography and videography for weddings, corporate events, and candidate shoots. LED wall rental also available.',
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
