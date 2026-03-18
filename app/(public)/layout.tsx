// app/(public)/layout.tsx
import React from 'react'
import Navbar from '@/components/public/Navbar'
import Footer from '@/components/public/Footer'
import { getContentByKey } from '@/services/content.service'

export default async function PublicLayout({ children }: { children: React.ReactNode }): Promise<React.ReactElement> {
  let contactEmail = 'info@horebsdc.org'
  try {
    contactEmail = (await getContentByKey('contact_email')) || contactEmail
  } catch {
    // Use default
  }

  return (
    <div className="min-h-screen flex flex-col bg-stone-50">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer contactEmail={contactEmail} />
    </div>
  )
}
