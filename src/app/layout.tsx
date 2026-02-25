import type { Metadata } from 'next'
import Providers from './providers'
import './globals.css'

export const metadata: Metadata = {
  title: 'Kyle Rise Car Park | Digital Parking Permits',
  description: 'Manage your parking permits, vehicles, and tickets at Kyle Rise Car Park, Ayr. An app by Local Connect.',
  keywords: 'parking, permits, Kyle Rise, Ayr, Local Connect, car park',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#0f172a" />
      </head>
      <body className="min-h-screen bg-surface text-gray-900 antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
