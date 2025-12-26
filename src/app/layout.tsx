import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Rate Card Calculator - YouPal Group',
  description: 'Professional rate card calculator for custom resources and SWAT teams',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className="font-sans">
        <div className="min-h-screen bg-background">
          {children}
        </div>
      </body>
    </html>
  )
} 