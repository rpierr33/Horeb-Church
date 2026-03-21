// app/not-found.tsx
import React from 'react'
import Link from 'next/link'

export default function NotFoundPage(): React.ReactElement {
  return (
    <section className="min-h-screen flex items-center justify-center bg-[#1a0a0e] px-4 relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(139,26,26,0.2)_0%,_transparent_60%)]" />

      <div className="relative z-10 max-w-md text-center">
        {/* 404 number */}
        <p className="text-[120px] sm:text-[160px] font-bold gradient-text-gold leading-none mb-4 opacity-80">404</p>

        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-4">Page Not Found</h1>
        <p className="text-white/50 text-lg font-light leading-relaxed mb-10">
          The page you are looking for doesn&apos;t exist or has been moved.
        </p>

        <Link
          href="/"
          className="group inline-flex items-center gap-3 px-10 py-4 text-sm font-medium tracking-[0.2em] uppercase text-[#0d0507] bg-[#D4AF37] hover:bg-[#E8C84A] transition-all duration-500 hover:shadow-[0_0_40px_rgba(212,175,55,0.2)] font-[family-name:var(--font-inter)]"
        >
          <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" /></svg>
          Return Home
        </Link>
      </div>
    </section>
  )
}
