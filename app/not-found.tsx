// app/not-found.tsx
import React from 'react'
import Link from 'next/link'

export default function NotFoundPage(): React.ReactElement {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0d0507] px-4">
      <div className="text-center">
        <p className="text-[#D4AF37] text-8xl sm:text-9xl font-bold opacity-20">404</p>
        <h1 className="text-2xl font-bold text-white mt-4 mb-3">Page Not Found</h1>
        <p className="text-white/40 mb-10 font-light">The page you are looking for does not exist.</p>
        <Link
          href="/"
          className="inline-flex items-center justify-center px-10 py-4 text-sm font-medium tracking-[0.2em] uppercase text-[#0d0507] bg-[#D4AF37] hover:bg-[#E8C84A] transition-colors"
        >
          Go Home
        </Link>
      </div>
    </div>
  )
}
