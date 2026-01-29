import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'World Cup 2030 Morocco — Slow Morocco',
  description: 'Your guide to the 2030 FIFA World Cup host cities in Morocco',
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
