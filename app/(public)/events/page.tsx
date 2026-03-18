// app/(public)/events/page.tsx
import React from 'react'
import { getPublishedEvents } from '@/services/event.service'
import EventCard from '@/components/public/EventCard'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Events | Horeb Seventh-Day Church',
  description: 'View upcoming and past events at Horeb Seventh-Day Church.',
}

export const dynamic = 'force-dynamic'

export default async function EventsPage(): Promise<React.ReactElement> {
  let events: Awaited<ReturnType<typeof getPublishedEvents>> = []
  try {
    events = await getPublishedEvents()
  } catch {
    // Fallback
  }

  return (
    <>
      <section className="relative pt-20 pb-16 sm:pt-32 sm:pb-24 bg-[#1a0a0e] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(139,26,26,0.3)_0%,_transparent_60%)]" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-12 bg-[#D4AF37]/40" />
            <span className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase font-medium">Calendar</span>
            <div className="h-px w-12 bg-[#D4AF37]/40" />
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white">Events</h1>
        </div>
      </section>

      <section className="bg-[#faf8f5] py-24 sm:py-32">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {events.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-[#9a8e8a] text-lg font-light">No events at this time. Check back soon.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {events.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
