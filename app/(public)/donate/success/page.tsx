// app/(public)/donate/success/page.tsx
import React from 'react'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Thank You',
}

export default function DonateSuccessPage(): React.ReactElement {
  return (
    <section className="min-h-screen flex items-center justify-center bg-[#faf8f5] px-4 relative overflow-hidden">
      {/* Decorative corners */}
      <div className="absolute top-0 left-0 w-40 h-40 border-l-2 border-t-2 border-[#D4AF37]/10" />
      <div className="absolute bottom-0 right-0 w-40 h-40 border-r-2 border-b-2 border-[#D4AF37]/10" />

      <div className="max-w-md text-center animate-fade-in-up">
        {/* Success icon with glow */}
        <div className="relative w-20 h-20 mx-auto mb-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle,_rgba(212,175,55,0.15)_0%,_transparent_70%)] scale-[2]" />
          <div className="relative w-20 h-20 border-2 border-[#D4AF37] flex items-center justify-center">
            <svg className="w-8 h-8 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-[#1a0a0e] mb-4">Thank You</h1>
        <p className="text-[#6b5e5a] text-lg font-light leading-relaxed mb-4">
          Your generous donation has been received. May God bless you abundantly for your kindness and support.
        </p>

        <div className="h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent my-8" />

        <p className="text-[#9a8e8a] text-sm mb-10">
          A confirmation will be sent to your email if provided.
        </p>

        <Link
          href="/"
          className="group inline-flex items-center gap-3 text-[#8B1A1A] font-medium hover:text-[#D4AF37] transition-colors text-sm tracking-[0.1em] uppercase font-[family-name:var(--font-inter)]"
        >
          <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" /></svg>
          Return Home
        </Link>
      </div>
    </section>
  )
}
