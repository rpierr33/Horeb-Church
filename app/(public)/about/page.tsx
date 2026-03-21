// app/(public)/about/page.tsx
import React from 'react'
import Image from 'next/image'
import { getMultipleContent } from '@/services/content.service'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Horeb Seventh-Day Church, our mission, service times, and location.',
}

export const dynamic = 'force-dynamic'

export default async function AboutPage(): Promise<React.ReactElement> {
  let content: Record<string, string> = {}
  try {
    content = await getMultipleContent([
      'about_title', 'about_body', 'service_times', 'location_text', 'contact_email',
    ])
  } catch {
    // Fallback
  }

  return (
    <>
      {/* Hero Banner */}
      <section className="relative pt-20 pb-16 sm:pt-32 sm:pb-24 bg-[#1a0a0e] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(139,26,26,0.3)_0%,_transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(212,175,55,0.05)_0%,_transparent_50%)]" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="section-label mb-6">
            <span>Our Story</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 animate-fade-in-up">
            {content.about_title || 'About Our Church'}
          </h1>
          <p className="text-white/50 text-lg font-light animate-fade-in-up-delay-1">Faith, community, and service since day one</p>
        </div>
      </section>

      {/* About Content */}
      <section className="bg-[#faf8f5] py-24 sm:py-32 relative overflow-hidden">
        {/* Decorative */}
        <div className="absolute top-0 left-0 w-40 h-40 border-l-2 border-t-2 border-[#D4AF37]/10" />

        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Decorative quote mark */}
          <div className="text-[#D4AF37]/15 text-[120px] leading-none font-serif text-center -mb-16 select-none">&ldquo;</div>
          <p className="text-[#4a3f3b] text-lg sm:text-xl leading-[1.9] whitespace-pre-line text-center">
            {content.about_body || 'Horeb Seventh-Day Church is a vibrant community of faith rooted in the teachings of the Bible. Our mission is to share the love of Christ through worship, community service, and spiritual education.'}
          </p>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="bg-white py-24 sm:py-32">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-label mb-4">
            <span>What We Believe</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1a0a0e] mb-16 text-center">Our Mission & Values</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                ),
                title: 'Scripture-Based',
                desc: 'We ground our faith and practice in the Holy Scriptures, the inspired Word of God.',
              },
              {
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                ),
                title: 'Community First',
                desc: 'We are called to love our neighbors and build strong bonds through fellowship and service.',
              },
              {
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                ),
                title: 'Grace & Love',
                desc: 'We extend the same grace and unconditional love that Christ has shown to each of us.',
              },
            ].map((item) => (
              <div key={item.title} className="text-center group">
                <div className="w-16 h-16 mx-auto mb-6 border border-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] group-hover:border-[#D4AF37]/50 group-hover:bg-[#D4AF37]/5 transition-all duration-500">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-[#1a0a0e] mb-3">{item.title}</h3>
                <p className="text-[#6b5e5a] text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Times + Location */}
      <section className="bg-[#1a0a0e] py-24 sm:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(212,175,55,0.05)_0%,_transparent_50%)]" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {/* Service Times */}
            <div>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 border border-[#D4AF37]/30 flex items-center justify-center">
                  <svg className="w-5 h-5 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <h2 className="text-white text-xs tracking-[0.25em] uppercase font-medium font-[family-name:var(--font-inter)]">Service Times</h2>
              </div>

              <div className="space-y-4">
                {[
                  { label: 'Sabbath School', time: 'Saturday 9:30 AM' },
                  { label: 'Divine Worship', time: 'Saturday 11:00 AM' },
                  { label: 'Prayer Meeting', time: 'Wednesday 7:00 PM' },
                ].map((service) => (
                  <div key={service.label} className="flex items-center justify-between py-4 border-b border-white/[0.06]">
                    <span className="text-white/60 font-light">{service.label}</span>
                    <span className="text-[#D4AF37] text-sm font-medium font-[family-name:var(--font-inter)]">{service.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Location & Contact */}
            <div>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 border border-[#D4AF37]/30 flex items-center justify-center">
                  <svg className="w-5 h-5 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                </div>
                <h2 className="text-white text-xs tracking-[0.25em] uppercase font-medium font-[family-name:var(--font-inter)]">Location & Contact</h2>
              </div>
              <div className="text-white/60 text-base leading-[2] whitespace-pre-line font-light mb-6">
                {content.location_text || 'Contact us for location details'}
              </div>
              {content.contact_email && (
                <a
                  href={`mailto:${content.contact_email}`}
                  className="group inline-flex items-center gap-3 text-[#D4AF37] text-sm font-medium hover:text-white transition-colors tracking-[0.1em] font-[family-name:var(--font-inter)]"
                >
                  <div className="w-10 h-10 border border-[#D4AF37]/30 flex items-center justify-center group-hover:border-[#D4AF37] transition-colors">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  </div>
                  {content.contact_email}
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
