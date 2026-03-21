// app/(public)/loading.tsx
import React from 'react'

export default function PublicLoading(): React.ReactElement {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#1a0a0e]">
      {/* Animated logo placeholder */}
      <div className="relative mb-8">
        <div className="w-16 h-16 border border-[#D4AF37]/20 animate-pulse" />
        <div className="absolute inset-0 bg-[radial-gradient(circle,_rgba(212,175,55,0.15)_0%,_transparent_70%)]" />
      </div>

      {/* Loading bar */}
      <div className="w-32 h-px bg-white/10 overflow-hidden">
        <div className="h-full w-full bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent skeleton" />
      </div>

      <p className="text-white/30 text-[10px] tracking-[0.3em] uppercase mt-6 font-[family-name:var(--font-inter)]">Loading</p>
    </div>
  )
}
