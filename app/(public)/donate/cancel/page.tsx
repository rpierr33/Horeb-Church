// app/(public)/donate/cancel/page.tsx
import React from 'react'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Donation Cancelled',
}

export default function DonateCancelPage(): React.ReactElement {
  return (
    <section className="min-h-screen flex items-center justify-center bg-[#faf8f5] px-4">
      <div className="max-w-md text-center animate-fade-in-up">
        <div className="w-16 h-16 mx-auto mb-8 border border-stone-300 flex items-center justify-center">
          <svg className="w-7 h-7 text-[#9a8e8a]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#1a0a0e] mb-4">Donation Cancelled</h1>
        <p className="text-[#6b5e5a] text-lg font-light leading-relaxed mb-10">
          No worries. Your donation was not processed. You can try again whenever you are ready.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/donate"
            className="inline-flex items-center justify-center px-8 py-3 text-sm font-medium tracking-[0.15em] uppercase text-[#0d0507] bg-[#D4AF37] hover:bg-[#E8C84A] transition-all duration-300 font-[family-name:var(--font-inter)]"
          >
            Try Again
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center px-8 py-3 text-sm font-medium tracking-[0.15em] uppercase text-[#4a3f3b] border border-stone-300 hover:border-[#D4AF37]/50 transition-all duration-300 font-[family-name:var(--font-inter)]"
          >
            Return Home
          </Link>
        </div>
      </div>
    </section>
  )
}
