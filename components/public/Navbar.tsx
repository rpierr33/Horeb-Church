// components/public/Navbar.tsx
'use client'

import React, { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

const navLinks = [
  { href: '/', label: 'HOME' },
  { href: '/live', label: 'LIVE' },
  { href: '/about', label: 'ABOUT' },
  { href: '/events', label: 'EVENTS' },
  { href: '/media', label: 'MEDIA' },
  { href: '/donate', label: 'DONATE' },
]

export default function Navbar(): React.ReactElement {
  const [mobileOpen, setMobileOpen] = useState<boolean>(false)
  const [scrolled, setScrolled] = useState<boolean>(false)
  const pathname = usePathname()

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 50)
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  function isActive(href: string): boolean {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0d0507]/90 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.3)] border-b border-white/[0.03]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <Image
                src="/images/hsdc-logo.png"
                alt="HSDC Logo"
                width={48}
                height={48}
                className="transition-transform duration-300 group-hover:scale-105"
              />
              <div className="hidden sm:block">
                <p className="text-[#D4AF37] font-bold text-sm tracking-[0.2em] leading-tight font-[family-name:var(--font-inter)]">
                  HOREB SEVENTH-DAY
                </p>
                <p className="text-white/50 text-[10px] tracking-[0.3em] uppercase font-[family-name:var(--font-inter)]">
                  Church
                </p>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative text-xs font-medium tracking-[0.15em] px-4 py-2 transition-colors duration-300 font-[family-name:var(--font-inter)] ${
                    isActive(link.href)
                      ? 'text-[#D4AF37]'
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  {link.label}
                  {/* Active underline indicator */}
                  <span
                    className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-px bg-[#D4AF37] transition-all duration-300 ${
                      isActive(link.href) ? 'w-6 opacity-100' : 'w-0 opacity-0'
                    }`}
                  />
                </Link>
              ))}
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden flex items-center gap-2 text-white/70 hover:text-[#D4AF37] transition-colors"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              <span className="text-xs font-medium tracking-[0.15em] font-[family-name:var(--font-inter)]">MENU</span>
              <div className="relative w-6 h-6 flex items-center justify-center">
                <span
                  className={`absolute h-px w-5 bg-current transition-all duration-300 ${
                    mobileOpen ? 'rotate-45' : '-translate-y-1.5'
                  }`}
                />
                <span
                  className={`absolute h-px w-5 bg-current transition-all duration-300 ${
                    mobileOpen ? 'opacity-0 scale-0' : 'opacity-100'
                  }`}
                />
                <span
                  className={`absolute h-px w-5 bg-current transition-all duration-300 ${
                    mobileOpen ? '-rotate-45' : 'translate-y-1.5'
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Fullscreen Menu */}
      <div
        className={`fixed inset-0 z-40 transition-all duration-500 ${
          mobileOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-[#0d0507]/98 backdrop-blur-2xl" />

        {/* Menu content */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full">
          {/* Logo */}
          <div className={`mb-12 transition-all duration-500 ${mobileOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`} style={{ transitionDelay: '0.1s' }}>
            <Image
              src="/images/hsdc-logo.png"
              alt="HSDC"
              width={64}
              height={64}
              className="opacity-40"
            />
          </div>

          {/* Nav Links */}
          <nav className="flex flex-col items-center gap-6">
            {navLinks.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`text-2xl font-light tracking-[0.25em] transition-all duration-500 ${
                  isActive(link.href) ? 'text-[#D4AF37]' : 'text-white/80 hover:text-[#D4AF37]'
                } ${mobileOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                style={{ transitionDelay: `${0.15 + i * 0.05}s` }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Bottom accent */}
          <div className={`mt-16 flex items-center gap-4 transition-all duration-500 ${mobileOpen ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: '0.45s' }}>
            <div className="h-px w-8 bg-[#D4AF37]/30" />
            <span className="text-white/20 text-[10px] tracking-[0.3em] uppercase font-[family-name:var(--font-inter)]">
              Worship &middot; Fellowship &middot; Service
            </span>
            <div className="h-px w-8 bg-[#D4AF37]/30" />
          </div>
        </div>
      </div>
    </>
  )
}
