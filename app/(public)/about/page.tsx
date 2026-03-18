// app/(public)/about/page.tsx
import React from 'react'
import Image from 'next/image'
import { getMultipleContent } from '@/services/content.service'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us | Horeb Seventh-Day Church',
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
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-12 bg-[#D4AF37]/40" />
            <span className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase font-medium">Our Story</span>
            <div className="h-px w-12 bg-[#D4AF37]/40" />
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            {content.about_title || 'About Our Church'}
          </h1>
          <p className="text-white/50 text-lg font-light">Faith, community, and service since day one</p>
        </div>
      </section>

      {/* About Content */}
      <section className="bg-[#faf8f5] py-24 sm:py-32">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[#4a3f3b] text-lg leading-[1.9] whitespace-pre-line">
            {content.about_body || 'Horeb Seventh-Day Church is a vibrant community of faith rooted in the teachings of the Bible. Our mission is to share the love of Christ through worship, community service, and spiritual education.'}
          </p>
        </div>
      </section>

      {/* Service Times + Location */}
      <section className="bg-[#1a0a0e] py-24 sm:py-32">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {/* Service Times */}
            <div>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-10 h-10 border border-[#D4AF37]/30 flex items-center justify-center">
                  <svg className="w-4 h-4 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <h2 className="text-white text-xs tracking-[0.25em] uppercase font-medium">Service Times</h2>
              </div>
              <div className="text-white/60 text-base leading-[2] whitespace-pre-line font-light">
                {content.service_times || 'Saturday Sabbath School: 9:30 AM\nSaturday Divine Worship: 11:00 AM\nWednesday Prayer Meeting: 7:00 PM'}
              </div>
            </div>

            {/* Location & Contact */}
            <div>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-10 h-10 border border-[#D4AF37]/30 flex items-center justify-center">
                  <svg className="w-4 h-4 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                </div>
                <h2 className="text-white text-xs tracking-[0.25em] uppercase font-medium">Location & Contact</h2>
              </div>
              <div className="text-white/60 text-base leading-[2] whitespace-pre-line font-light mb-6">
                {content.location_text || 'Contact us for location details'}
              </div>
              {content.contact_email && (
                <a
                  href={`mailto:${content.contact_email}`}
                  className="inline-flex items-center gap-2 text-[#D4AF37] text-sm font-medium hover:text-white transition-colors tracking-[0.1em]"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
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
