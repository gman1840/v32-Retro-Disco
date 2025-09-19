import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Dana Point Disco',
  description: 'Silent Disco Rentals in Orange County & North SD',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
