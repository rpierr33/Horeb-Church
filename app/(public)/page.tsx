// app/(public)/page.tsx
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { getMultipleContent } from '@/services/content.service'
import { getPublishedEvents } from '@/services/event.service'
import { getFeaturedMedia } from '@/services/media.service'
import EventCard from '@/components/public/EventCard'
import ScrollReveal from '@/components/public/ScrollReveal'
import { getLatestVideos } from '@/lib/youtube'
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
  let latestVideos: Awaited<ReturnType<typeof getLatestVideos>> = []

  try {
    content = await getMultipleContent(['hero_title', 'hero_subtitle', 'welcome_message', 'service_times'])
    featuredEvents = await getPublishedEvents({ featured: true, limit: 3 })
    featuredMedia = await getFeaturedMedia(6)
    latestVideos = await getLatestVideos(5)
  } catch {
    // Graceful fallback
  }

  return (
    <>
      <ScrollReveal />

      {/* ─── Hero — Full viewport, cinematic ─── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Layered background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0d0507] via-[#1a0a0e] to-[#0d0507]" />

        {/* Subtle cross pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23D4AF37\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />

        {/* Animated radial glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(139,26,26,0.35)_0%,_transparent_65%)] pulse-glow" />

        {/* Additional gold accent glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle,_rgba(212,175,55,0.08)_0%,_transparent_70%)] pulse-glow" style={{ animationDelay: '2s' }} />

        {/* Shimmer sweep */}
        <div className="absolute inset-0 shimmer-effect" />

        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
          {/* Logo with float animation */}
          <div className="mb-10 flex justify-center animate-fade-in-up">
            <Image
              src="/images/hsdc-logo.png"
              alt="Horeb Seventh-Day Church"
              width={180}
              height={180}
              className="drop-shadow-[0_0_80px_rgba(212,175,55,0.2)] animate-float"
              priority
            />
          </div>

          {/* Church Name */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-2 tracking-tight animate-fade-in-up-delay-1">
            <span className="gradient-text-gold drop-shadow-[0_2px_20px_rgba(212,175,55,0.2)]">
              Horeb Seventh-Day
            </span>
          </h1>
          <p className="text-white/40 text-sm sm:text-base tracking-[0.4em] uppercase mb-8 animate-fade-in-up-delay-1 font-[family-name:var(--font-inter)]">
            Church
          </p>

          {/* Subtitle */}
          <p className="text-white/70 text-lg sm:text-xl lg:text-2xl font-light max-w-2xl mx-auto mb-12 leading-relaxed animate-fade-in-up-delay-2">
            {content.hero_subtitle || 'A place of worship, fellowship, and spiritual growth'}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up-delay-3">
            <Link
              href="/about"
              className="group relative inline-flex items-center justify-center px-10 py-4 text-sm font-medium tracking-[0.2em] uppercase text-white border border-white/20 hover:border-[#D4AF37]/50 transition-all duration-500 hover:shadow-[0_0_40px_rgba(212,175,55,0.15)] font-[family-name:var(--font-inter)]"
            >
              <span className="relative z-10">Discover More</span>
              <div className="absolute inset-0 bg-[#D4AF37]/0 group-hover:bg-[#D4AF37]/10 transition-colors duration-500" />
            </Link>
            <Link
              href="/events"
              className="group relative inline-flex items-center justify-center px-10 py-4 text-sm font-medium tracking-[0.2em] uppercase text-[#0d0507] bg-[#D4AF37] hover:bg-[#E8C84A] transition-all duration-500 hover:shadow-[0_0_40px_rgba(212,175,55,0.3)] font-[family-name:var(--font-inter)]"
            >
              View Events
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 animate-fade-in-up-delay-3">
          <span className="text-[10px] tracking-[0.3em] uppercase font-[family-name:var(--font-inter)]">Scroll</span>
          <svg className="w-4 h-4 animate-scroll-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7" />
          </svg>
        </div>
      </section>

      {/* ─── Welcome Section ─── */}
      <section className="relative bg-[#faf8f5] py-24 sm:py-32 overflow-hidden">
        {/* Decorative corner accent */}
        <div className="absolute top-0 left-0 w-32 h-32 border-l-2 border-t-2 border-[#D4AF37]/10" />
        <div className="absolute bottom-0 right-0 w-32 h-32 border-r-2 border-b-2 border-[#D4AF37]/10" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="reveal">
            <div className="section-label mb-8">
              <span>Welcome</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a0a0e] mb-8 leading-tight">
              {content.hero_title || 'Welcome to Horeb Seventh-Day Church'}
            </h2>
            <p className="text-[#4a3f3b] text-lg leading-relaxed max-w-3xl mx-auto whitespace-pre-line">
              {content.welcome_message || 'We are a community of believers dedicated to worshipping God and serving our neighbors. Whether you are a longtime member or a first-time visitor, you are welcome here.'}
            </p>
          </div>
        </div>
      </section>

      {/* ─── Service Times ─── */}
      <section className="bg-[#1a0a0e] py-16 sm:py-24 relative overflow-hidden">
        {/* Background accent */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(212,175,55,0.05)_0%,_transparent_60%)]" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                ),
                title: 'Sabbath School',
                time: 'Saturday 9:30 AM',
                desc: 'Bible study and discussion',
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                ),
                title: 'Divine Worship',
                time: 'Saturday 11:00 AM',
                desc: 'Main worship service',
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                ),
                title: 'Prayer Meeting',
                time: 'Wednesday 7:00 PM',
                desc: 'Midweek prayer & fellowship',
              },
            ].map((item) => (
              <div key={item.title} className="reveal group relative">
                <div className="relative p-8 border border-white/[0.06] bg-white/[0.02] hover:border-[#D4AF37]/20 transition-all duration-500 text-center">
                  {/* Top accent line */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent group-hover:w-24 transition-all duration-500" />

                  <div className="w-14 h-14 mx-auto mb-5 border border-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] group-hover:border-[#D4AF37]/50 group-hover:bg-[#D4AF37]/5 transition-all duration-500">
                    {item.icon}
                  </div>
                  <h3 className="text-white text-xs tracking-[0.2em] uppercase mb-2 font-medium font-[family-name:var(--font-inter)]">{item.title}</h3>
                  <p className="text-[#D4AF37] text-xl font-light mb-1">{item.time}</p>
                  <p className="text-white/30 text-sm font-[family-name:var(--font-inter)]">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Featured Events ─── */}
      <section className="bg-[#faf8f5] py-24 sm:py-32">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal">
            <div className="section-label mb-4">
              <span>Upcoming</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1a0a0e] mb-12 text-center">Featured Events</h2>
          </div>

          {featuredEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredEvents.map((event, i) => (
                <div key={event.id} className={`reveal reveal-delay-${i + 1}`}>
                  <EventCard event={event} />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { title: 'Sabbath Worship Service', date: 'Every Saturday', desc: 'Join us for our weekly worship service filled with praise, prayer, and the Word of God.' },
                { title: 'Youth Fellowship Night', date: 'Friday Evenings', desc: 'A vibrant gathering for young people to connect, worship, and grow in faith together.' },
                { title: 'Community Prayer Meeting', date: 'Wednesday 7:00 PM', desc: 'Come together in prayer and intercession for our church, community, and the world.' },
              ].map((item, i) => (
                <div key={item.title} className={`reveal reveal-delay-${i + 1} group card-hover`}>
                  <div className="bg-white overflow-hidden">
                    <div className="aspect-[4/3] bg-gradient-to-br from-[#1a0a0e] to-[#8B1A1A] flex items-center justify-center overflow-hidden relative">
                      <Image src="/images/hsdc-logo.png" alt="HSDC" width={80} height={80} className="opacity-20 group-hover:opacity-40 transition-all duration-700 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>
                    <div className="p-6">
                      <p className="text-[#D4AF37] text-[11px] tracking-[0.2em] uppercase font-medium mb-2 font-[family-name:var(--font-inter)]">{item.date}</p>
                      <h3 className="text-xl font-bold text-[#1a0a0e] mb-3 leading-tight group-hover:text-[#8B1A1A] transition-colors">{item.title}</h3>
                      <p className="text-[#6b5e5a] text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="text-center mt-12 reveal">
            <Link
              href="/events"
              className="group inline-flex items-center gap-3 text-[#8B1A1A] font-medium hover:text-[#D4AF37] transition-colors text-sm tracking-[0.1em] uppercase font-[family-name:var(--font-inter)]"
            >
              View All Events
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Latest Sermons — YouTube embeds ─── */}
      <section className="bg-[#1a0a0e] py-24 sm:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(139,26,26,0.2)_0%,_transparent_50%)]" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal">
            <div className="section-label mb-4">
              <span>Watch</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-12 text-center">Latest Services</h2>
          </div>

          {latestVideos.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {latestVideos.map((video, i) => (
                <div key={video.id} className={`reveal reveal-delay-${Math.min(i + 1, 4)} group`}>
                  <div className="aspect-video bg-black overflow-hidden rounded-sm border border-white/[0.06]">
                    <iframe
                      src={`https://www.youtube.com/embed/${video.id}?rel=0`}
                      title={video.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                      loading="lazy"
                    />
                  </div>
                  <div className="mt-3 flex items-center gap-3">
                    <div className="w-1 h-6 bg-[#D4AF37]/40" />
                    <p className="text-white/70 text-sm font-medium font-[family-name:var(--font-inter)]">{video.title}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-white/40 text-center text-lg font-light">Videos loading soon. Visit our YouTube channel for the latest services.</p>
          )}

          <div className="text-center mt-12 reveal">
            <a
              href="https://www.youtube.com/@horebseventhdaychurch"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 text-[#D4AF37] font-medium hover:text-white transition-colors text-sm tracking-[0.1em] uppercase font-[family-name:var(--font-inter)]"
            >
              Watch More on YouTube
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
            </a>
          </div>
        </div>
      </section>

      {/* ─── Photo Gallery ─── */}
      <section className="bg-[#faf8f5] py-24 sm:py-32">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal">
            <div className="section-label mb-4">
              <span>Gallery</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1a0a0e] mb-12 text-center">Our Community</h2>
          </div>

          <div className="reveal">
            {featuredMedia.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
                {featuredMedia.map((asset, i) => (
                  <div key={asset.id} className={`aspect-square overflow-hidden relative group cursor-pointer ${i === 0 ? 'sm:col-span-2 sm:row-span-2 sm:aspect-square' : ''}`}>
                    <img
                      src={asset.thumbnailUrl ?? asset.url}
                      alt={asset.title ?? 'Photo'}
                      className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
                    {asset.title && (
                      <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                        <p className="text-white text-sm font-medium">{asset.title}</p>
                      </div>
                    )}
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
                ].map((item, i) => (
                  <div key={item.alt} className={`aspect-square overflow-hidden relative group cursor-pointer ${i === 0 ? 'sm:col-span-2 sm:row-span-2 sm:aspect-square' : ''}`}>
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                      <p className="text-white text-sm font-medium">{item.alt}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="text-center mt-12 reveal">
            <Link
              href="/media"
              className="group inline-flex items-center gap-3 text-[#8B1A1A] font-medium hover:text-[#D4AF37] transition-colors text-sm tracking-[0.1em] uppercase font-[family-name:var(--font-inter)]"
            >
              View Full Gallery
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Donate CTA ─── */}
      <section className="relative py-24 sm:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#8B1A1A] via-[#6b1515] to-[#4a1019]" />

        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
        <div className="absolute top-8 left-8 w-24 h-24 border border-[#D4AF37]/10 opacity-50" />
        <div className="absolute bottom-8 right-8 w-24 h-24 border border-[#D4AF37]/10 opacity-50" />

        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'40\' height=\'40\' viewBox=\'0 0 40 40\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M20 20.5V18H0v-2h20v-2H0v-2h20v-2H0V8h20V6H0V4h20V2H0V0h22v20.5h2V0h2v20.5h2V0h2v20.5h2V0h2v20.5h2V0h2v22H20v-1.5zM0 20h2v20H0V20zm4 0h2v20H4V20zm4 0h2v20H8V20zm4 0h2v20h-2V20zm4 0h2v20h-2V20z\' fill=\'%23ffffff\' fill-opacity=\'1\' fill-rule=\'evenodd\'/%3E%3C/svg%3E")' }} />

        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center reveal">
          <div className="w-16 h-16 mx-auto mb-8 border border-[#D4AF37]/30 flex items-center justify-center">
            <svg className="w-7 h-7 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Support Our Ministry
          </h2>
          <p className="text-white/80 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
            Your generous contributions help us continue serving our community and spreading the gospel.
          </p>
          <Link
            href="/donate"
            className="group inline-flex items-center justify-center px-12 py-4 text-sm font-medium tracking-[0.2em] uppercase text-[#1a0a0e] bg-[#D4AF37] hover:bg-[#E8C84A] transition-all duration-500 hover:shadow-[0_0_50px_rgba(212,175,55,0.3)] font-[family-name:var(--font-inter)]"
          >
            <svg className="w-4 h-4 mr-3 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            Give Today
          </Link>
        </div>
      </section>
    </>
  )
}
