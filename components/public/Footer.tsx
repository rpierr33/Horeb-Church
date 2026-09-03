// components/public/Footer.tsx
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

interface FooterProps {
  contactEmail?: string
}

const footerLinks = [
  { href: '/', label: 'Home' },
  { href: '/live', label: 'Live' },
  { href: '/about', label: 'About' },
  { href: '/events', label: 'Events' },
  { href: '/media', label: 'Media' },
  { href: '/donate', label: 'Donate' },
]

export default function Footer({ contactEmail = 'info@horebsdc.org' }: FooterProps): React.ReactElement {
  return (
    <footer className="bg-[#0d0507] text-white/50">
      {/* Top border accent */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <Image src="/images/hsdc-logo.png" alt="HSDC" width={44} height={44} />
              <div>
                <p className="text-[#D4AF37] font-bold text-sm tracking-[0.15em] font-[family-name:var(--font-inter)]">HOREB SEVENTH-DAY</p>
                <p className="text-white/30 text-[10px] tracking-[0.3em] uppercase font-[family-name:var(--font-inter)]">Church</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed max-w-xs mb-8">
              A community of believers dedicated to worshipping God, serving our neighbors, and growing together in faith.
            </p>

            {/* Social */}
            <div className="flex gap-3">
              <a
                href="https://www.youtube.com/@horebseventhdaychurch"
                target="_blank"
                rel="noopener noreferrer"
                className="group w-10 h-10 border border-white/10 flex items-center justify-center hover:border-[#D4AF37]/50 hover:bg-[#D4AF37]/5 transition-all duration-300"
                aria-label="YouTube"
              >
                <svg className="w-4 h-4 group-hover:text-[#D4AF37] transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
            </div>
          </div>

          {/* Links */}
          <div className="md:col-span-3">
            <h4 className="text-white/80 text-xs tracking-[0.2em] uppercase font-medium mb-6 font-[family-name:var(--font-inter)]">Navigate</h4>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-[#D4AF37] transition-colors inline-flex items-center gap-2 group"
                  >
                    <span className="w-0 group-hover:w-3 h-px bg-[#D4AF37] transition-all duration-300" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Service Times */}
          <div className="md:col-span-4">
            <h4 className="text-white/80 text-xs tracking-[0.2em] uppercase font-medium mb-6 font-[family-name:var(--font-inter)]">Contact</h4>
            <a
              href={`mailto:${contactEmail}`}
              className="text-sm hover:text-[#D4AF37] transition-colors block mb-8"
            >
              {contactEmail}
            </a>

            <h4 className="text-white/80 text-xs tracking-[0.2em] uppercase font-medium mb-4 font-[family-name:var(--font-inter)]">Service Times</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Sabbath School</span>
                <span className="text-[#D4AF37]/60 font-[family-name:var(--font-inter)]">Sat 9:30 AM</span>
              </div>
              <div className="flex justify-between">
                <span>Divine Worship</span>
                <span className="text-[#D4AF37]/60 font-[family-name:var(--font-inter)]">Sat 11:00 AM</span>
              </div>
              <div className="flex justify-between">
                <span>Prayer Meeting</span>
                <span className="text-[#D4AF37]/60 font-[family-name:var(--font-inter)]">Wed 7:00 PM</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/[0.04]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-[11px] text-white/25 tracking-wide font-[family-name:var(--font-inter)]">
            &copy; {new Date().getFullYear()} Horeb Seventh-Day Church. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            <div className="h-px w-6 bg-[#D4AF37]/20" />
            <p className="text-[11px] text-white/15 tracking-wide font-[family-name:var(--font-inter)]">
              Worship &middot; Fellowship &middot; Service
            </p>
            <div className="h-px w-6 bg-[#D4AF37]/20" />
          </div>
        </div>
      </div>
    </footer>
  )
}
