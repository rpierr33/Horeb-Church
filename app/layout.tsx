// app/layout.tsx
import type { Metadata } from 'next'
import './globals.css'
import React from 'react'

export const metadata: Metadata = {
  title: 'Horeb Seventh-Day Church',
  description: 'Welcome to Horeb Seventh-Day Church — a place of worship, fellowship, and spiritual growth.',
}

export default function RootLayout({ children }: { children: React.ReactNode }): React.ReactElement {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
