// app/(public)/events/[slug]/page.tsx
import React from 'react'
import Link from 'next/link'
import { getEventBySlug } from '@/services/event.service'
import MediaGrid from '@/components/public/MediaGrid'
import VideoPlayer from '@/components/public/VideoPlayer'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

interface EventPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: EventPageProps): Promise<Metadata> {
  const { slug } = await params
  const event = await getEventBySlug(slug)
  if (!event || !event.published) return { title: 'Event Not Found' }
  return {
    title: `${event.title} | Horeb Seventh-Day Church`,
    description: event.shortDescription,
  }
}

export const dynamic = 'force-dynamic'

export default async function EventDetailPage({ params }: EventPageProps): Promise<React.ReactElement> {
  const { slug } = await params
  const event = await getEventBySlug(slug)

  if (!event || !event.published) {
    notFound()
  }

  const images = event.mediaAssets.filter((a) => a.type === 'image')
  const videos = event.mediaAssets.filter((a) => a.type === 'video')

  const formattedDate = new Date(event.eventDate).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <>
      {/* Hero */}
      <section className="relative pt-20 pb-16 sm:pt-32 sm:pb-24 bg-[#1a0a0e] overflow-hidden">
        {event.coverImageUrl && (
          <>
            <div className="absolute inset-0">
              <img src={event.coverImageUrl} alt="" className="w-full h-full object-cover opacity-20" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#1a0a0e] via-[#1a0a0e]/80 to-[#1a0a0e]/60" />
          </>
        )}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(139,26,26,0.3)_0%,_transparent_60%)]" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 text-[#D4AF37]/70 hover:text-[#D4AF37] transition-colors text-xs tracking-[0.2em] uppercase mb-8"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            Back to Events
          </Link>
          <p className="text-[#D4AF37] text-[11px] tracking-[0.25em] uppercase font-medium mb-4">{formattedDate}</p>
          <h1 className="text-3xl sm:text-5xl font-bold text-white mb-4">{event.title}</h1>
          {event.location && (
            <p className="text-white/40 text-sm flex items-center justify-center gap-2">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              {event.location}
            </p>
          )}
        </div>
      </section>

      {/* Content */}
      <section className="bg-[#faf8f5] py-24 sm:py-32">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-[#4a3f3b] text-lg leading-[1.9] whitespace-pre-line">{event.description}</div>
        </div>
      </section>

      {/* Photos */}
      {images.length > 0 && (
        <section className="bg-white py-24 sm:py-32">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-center gap-4 mb-12">
              <div className="h-px w-12 bg-[#D4AF37]/40" />
              <span className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase font-medium">Photos</span>
              <div className="h-px w-12 bg-[#D4AF37]/40" />
            </div>
            <MediaGrid assets={images} />
          </div>
        </section>
      )}

      {/* Videos */}
      {videos.length > 0 && (
        <section className="bg-[#1a0a0e] py-24 sm:py-32">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-center gap-4 mb-12">
              <div className="h-px w-12 bg-[#D4AF37]/40" />
              <span className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase font-medium">Videos</span>
              <div className="h-px w-12 bg-[#D4AF37]/40" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {videos.map((video) => (
                <VideoPlayer key={video.id} asset={video} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
