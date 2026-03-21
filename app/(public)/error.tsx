// app/(public)/error.tsx
'use client'

import React from 'react'
import Link from 'next/link'

interface ErrorPageProps {
  error: Error
  reset: () => void
}

export default function PublicError({ reset }: ErrorPageProps): React.ReactElement {
  return (
    <section className="min-h-screen flex items-center justify-center bg-[#faf8f5] px-4">
      <div className="max-w-md text-center">
        <div className="w-16 h-16 mx-auto mb-8 border border-red-200 flex items-center justify-center">
          <svg className="w-7 h-7 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-[#1a0a0e] mb-4">Something Went Wrong</h1>
        <p className="text-[#6b5e5a] text-lg font-light leading-relaxed mb-10">
          We encountered an unexpected error. Please try again or return to the home page.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={reset}
            className="inline-flex items-center justify-center px-8 py-3 text-sm font-medium tracking-[0.15em] uppercase text-[#0d0507] bg-[#D4AF37] hover:bg-[#E8C84A] transition-colors font-[family-name:var(--font-inter)]"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center px-8 py-3 text-sm font-medium tracking-[0.15em] uppercase text-[#4a3f3b] border border-stone-300 hover:border-[#D4AF37]/50 transition-colors font-[family-name:var(--font-inter)]"
          >
            Return Home
          </Link>
        </div>
      </div>
    </section>
  )
}
