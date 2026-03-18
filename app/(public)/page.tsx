// app/(public)/page.tsx
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { getMultipleContent } from '@/services/content.service'
import { getPublishedEvents } from '@/services/event.service'
import { getFeaturedMedia } from '@/services/media.service'
import EventCard from '@/components/public/EventCard'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Horeb Seventh-Day Church',
  description: 'Welcome to Horeb Seventh-Day Church — a place of worship, fellowship, and spiritual growth.',
}

export const dynamic = 'force-dynamic'

export default async function HomePage(): Promise<React.ReactElement> {
  let content: Record<string, string> = {}
  let featuredEvents: Awaited<ReturnType<typeof getPublishedEvents>> = []
  let featuredMedia: Awaited<ReturnType<typeof getFeaturedMedia>> = []

  try {
    content = await getMultipleContent(['hero_title', 'hero_subtitle', 'welcome_message', 'service_times'])
    featuredEvents = await getPublishedEvents({ featured: true, limit: 3 })
    featuredMedia = await getFeaturedMedia(6)
  } catch {
    // Graceful fallback
  }

  return (
    <>
      {/* Hero — Full viewport, dark cinematic feel */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0d0507] via-[#1a0a0e] to-[#0d0507]" />
        {/* Subtle texture overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23D4AF37\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />
        {/* Radial glow — crimson red matching logo */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(139,26,26,0.35)_0%,_transparent_65%)]" />

        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
          {/* Logo */}
          <div className="mb-10 flex justify-center">
            <Image
              src="/images/hsdc-logo.png"
              alt="Horeb Seventh-Day Church"
              width={180}
              height={180}
              className="drop-shadow-[0_0_60px_rgba(212,175,55,0.25)]"
              priority
            />
          </div>

          {/* Church Name */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-2 tracking-tight">
            <span className="text-[#D4AF37] drop-shadow-[0_2px_20px_rgba(212,175,55,0.2)]">
              Horeb Seventh-Day
            </span>
          </h1>
          <p className="text-white/40 text-sm sm:text-base tracking-[0.4em] uppercase mb-8">
            Church
          </p>

          {/* Subtitle */}
          <p className="text-white/70 text-lg sm:text-xl lg:text-2xl font-light max-w-2xl mx-auto mb-12 leading-relaxed">
            {content.hero_subtitle || 'A place of worship, fellowship, and spiritual growth'}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/about"
              className="group relative inline-flex items-center justify-center px-10 py-4 text-sm font-medium tracking-[0.2em] uppercase text-white border border-white/20 hover:border-[#D4AF37]/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(212,175,55,0.15)]"
            >
              <span className="relative z-10">Discover More</span>
              <div className="absolute inset-0 bg-[#D4AF37]/0 group-hover:bg-[#D4AF37]/10 transition-colors duration-300" />
            </Link>
            <Link
              href="/events"
              className="group relative inline-flex items-center justify-center px-10 py-4 text-sm font-medium tracking-[0.2em] uppercase text-[#0d0507] bg-[#D4AF37] hover:bg-[#E8C84A] transition-all duration-300 hover:shadow-[0_0_30px_rgba(212,175,55,0.3)]"
            >
              View Events
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30">
          <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent" />
        </div>
      </section>

      {/* Welcome Section */}
      <section className="relative bg-[#faf8f5] py-24 sm:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px w-12 bg-[#D4AF37]/40" />
            <span className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase font-medium">Welcome</span>
            <div className="h-px w-12 bg-[#D4AF37]/40" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a0a0e] mb-8 leading-tight">
            {content.hero_title || 'Welcome to Horeb Seventh-Day Church'}
          </h2>
          <p className="text-[#4a3f3b] text-lg leading-relaxed max-w-3xl mx-auto whitespace-pre-line">
            {content.welcome_message || 'We are a community of believers dedicated to worshipping God and serving our neighbors. Whether you are a longtime member or a first-time visitor, you are welcome here.'}
          </p>
        </div>
      </section>

      {/* Service Times Band */}
      <section className="bg-[#1a0a0e] py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="group">
              <div className="w-12 h-12 mx-auto mb-4 border border-[#D4AF37]/30 flex items-center justify-center group-hover:border-[#D4AF37] transition-colors">
                <svg className="w-5 h-5 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h3 className="text-white text-xs tracking-[0.2em] uppercase mb-2 font-medium">Sabbath School</h3>
              <p className="text-white/50 text-lg font-light">Saturday 9:30 AM</p>
            </div>
            <div className="group">
              <div className="w-12 h-12 mx-auto mb-4 border border-[#D4AF37]/30 flex items-center justify-center group-hover:border-[#D4AF37] transition-colors">
                <svg className="w-5 h-5 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
              </div>
              <h3 className="text-white text-xs tracking-[0.2em] uppercase mb-2 font-medium">Divine Worship</h3>
              <p className="text-white/50 text-lg font-light">Saturday 11:00 AM</p>
            </div>
            <div className="group">
              <div className="w-12 h-12 mx-auto mb-4 border border-[#D4AF37]/30 flex items-center justify-center group-hover:border-[#D4AF37] transition-colors">
                <svg className="w-5 h-5 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
              </div>
              <h3 className="text-white text-xs tracking-[0.2em] uppercase mb-2 font-medium">Prayer Meeting</h3>
              <p className="text-white/50 text-lg font-light">Wednesday 7:00 PM</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Events — show DB events or fallback dummy cards */}
      <section className="bg-[#faf8f5] py-24 sm:py-32">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12 bg-[#D4AF37]/40" />
            <span className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase font-medium">Upcoming</span>
            <div className="h-px w-12 bg-[#D4AF37]/40" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1a0a0e] mb-12 text-center">Featured Events</h2>
          {featuredEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {[
                { title: 'Sabbath Worship Service', date: 'Every Saturday', desc: 'Join us for our weekly worship service filled with praise, prayer, and the Word of God.' },
                { title: 'Youth Fellowship Night', date: 'Friday Evenings', desc: 'A vibrant gathering for young people to connect, worship, and grow in faith together.' },
                { title: 'Community Prayer Meeting', date: 'Wednesday 7:00 PM', desc: 'Come together in prayer and intercession for our church, community, and the world.' },
              ].map((item) => (
                <div key={item.title} className="group">
                  <div className="aspect-[4/3] bg-gradient-to-br from-[#1a0a0e] to-[#8B1A1A] flex items-center justify-center overflow-hidden">
                    <Image src="/images/hsdc-logo.png" alt="HSDC" width={80} height={80} className="opacity-30 group-hover:opacity-50 transition-opacity duration-500" />
                  </div>
                  <div className="pt-5">
                    <p className="text-[#D4AF37] text-[11px] tracking-[0.2em] uppercase font-medium mb-2">{item.date}</p>
                    <h3 className="text-xl font-bold text-[#1a0a0e] mb-2 leading-tight">{item.title}</h3>
                    <p className="text-[#6b5e5a] text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
          <div className="text-center mt-12">
            <Link
              href="/events"
              className="inline-flex items-center gap-2 text-[#8B1A1A] font-medium hover:text-[#D4AF37] transition-colors text-sm tracking-[0.1em] uppercase"
            >
              View All Events
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Latest Sermons — YouTube embeds */}
      <section className="bg-[#1a0a0e] py-24 sm:py-32">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12 bg-[#D4AF37]/40" />
            <span className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase font-medium">Watch</span>
            <div className="h-px w-12 bg-[#D4AF37]/40" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-12 text-center">Latest Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { id: 'live_stream', title: 'HSDC Worship Service | 03/14/2026' },
              { id: 'live_stream_2', title: 'HSDC Worship Service | 03/07/2026' },
            ].map((video, i) => (
              <div key={video.id} className="group">
                <div className="aspect-video bg-black overflow-hidden">
                  <iframe
                    src={`https://www.youtube.com/embed/${i === 0 ? 'dQw4w9WgXcQ' : 'dQw4w9WgXcQ'}?rel=0`}
                    title={video.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                    loading="lazy"
                  />
                </div>
                <p className="text-white/70 text-sm font-medium mt-3">{video.title}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <a
              href="https://www.youtube.com/@horebseventhdaychurch"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#D4AF37] font-medium hover:text-white transition-colors text-sm tracking-[0.1em] uppercase"
            >
              Watch More on YouTube
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
            </a>
          </div>
        </div>
      </section>

      {/* Photo Gallery — show DB media or placeholder images */}
      <section className="bg-[#faf8f5] py-24 sm:py-32">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12 bg-[#D4AF37]/40" />
            <span className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase font-medium">Gallery</span>
            <div className="h-px w-12 bg-[#D4AF37]/40" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1a0a0e] mb-12 text-center">Our Community</h2>
          {featuredMedia.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
              {featuredMedia.map((asset) => (
                <div key={asset.id} className="aspect-square overflow-hidden relative group cursor-pointer">
                  <img
                    src={asset.thumbnailUrl ?? asset.url}
                    alt={asset.title ?? 'Photo'}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
              {[
                { src: 'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=600&h=600&fit=crop', alt: 'Worship service' },
                { src: 'https://images.unsplash.com/photo-1519491050282-cf00c82424bf?w=600&h=600&fit=crop', alt: 'Church fellowship' },
                { src: 'https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=600&h=600&fit=crop', alt: 'Bible study' },
                { src: 'https://images.unsplash.com/photo-1544427920-c49ccfb85579?w=600&h=600&fit=crop', alt: 'Community gathering' },
                { src: 'https://images.unsplash.com/photo-1507692049790-de58290a4334?w=600&h=600&fit=crop', alt: 'Prayer and worship' },
                { src: 'https://images.unsplash.com/photo-1445445290350-18a3b86e0b5a?w=600&h=600&fit=crop', alt: 'Church community' },
              ].map((item) => (
                <div key={item.alt} className="aspect-square overflow-hidden relative group cursor-pointer">
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                </div>
              ))}
            </div>
          )}
          <div className="text-center mt-12">
            <Link
              href="/media"
              className="inline-flex items-center gap-2 text-[#8B1A1A] font-medium hover:text-[#D4AF37] transition-colors text-sm tracking-[0.1em] uppercase"
            >
              View Full Gallery
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Donate CTA */}
      <section className="relative py-24 sm:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#8B1A1A] to-[#4a1019]" />
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'40\' height=\'40\' viewBox=\'0 0 40 40\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M20 20.5V18H0v-2h20v-2H0v-2h20v-2H0V8h20V6H0V4h20V2H0V0h22v20.5h2V0h2v20.5h2V0h2v20.5h2V0h2v20.5h2V0h2v22H20v-1.5zM0 20h2v20H0V20zm4 0h2v20H4V20zm4 0h2v20H8V20zm4 0h2v20h-2V20zm4 0h2v20h-2V20z\' fill=\'%23ffffff\' fill-opacity=\'1\' fill-rule=\'evenodd\'/%3E%3C/svg%3E")' }} />
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Support Our Ministry
          </h2>
          <p className="text-white/80 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
            Your generous contributions help us continue serving our community and spreading the gospel.
          </p>
          <Link
            href="/donate"
            className="inline-flex items-center justify-center px-12 py-4 text-sm font-medium tracking-[0.2em] uppercase text-[#1a0a0e] bg-[#D4AF37] hover:bg-[#E8C84A] transition-all duration-300 hover:shadow-[0_0_40px_rgba(212,175,55,0.3)]"
          >
            Donate
          </Link>
        </div>
      </section>
    </>
  )
}
