// app/(public)/donate/success/page.tsx
import React from 'react'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Thank You | Horeb Seventh-Day Church',
}

export default function DonateSuccessPage(): React.ReactElement {
  return (
    <section className="min-h-screen flex items-center justify-center bg-[#faf8f5] px-4">
      <div className="max-w-md text-center">
        <div className="w-16 h-16 mx-auto mb-8 border-2 border-[#D4AF37] flex items-center justify-center">
          <svg className="w-7 h-7 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#1a0a0e] mb-4">Thank You</h1>
        <p className="text-[#6b5e5a] text-lg font-light leading-relaxed mb-10">
          Your generous donation has been received. May God bless you abundantly for your kindness and support.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[#8B1A1A] font-medium hover:text-[#D4AF37] transition-colors text-sm tracking-[0.1em] uppercase"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" /></svg>
          Return Home
        </Link>
      </div>
    </section>
  )
}
