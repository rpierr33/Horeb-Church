// app/(public)/events/page.tsx
import React from 'react'
import Image from 'next/image'
import { getPublishedEvents } from '@/services/event.service'
import EventCard from '@/components/public/EventCard'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Events',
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
          <div className="section-label mb-6">
            <span>Calendar</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white animate-fade-in-up">Events</h1>
          <p className="text-white/40 text-lg font-light mt-4 animate-fade-in-up-delay-1">Stay connected with what&apos;s happening</p>
        </div>
      </section>

      <section className="bg-[#faf8f5] py-24 sm:py-32">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {events.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-20 h-20 mx-auto mb-8 border border-[#D4AF37]/20 flex items-center justify-center">
                <svg className="w-8 h-8 text-[#D4AF37]/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#1a0a0e] mb-3">No Events Scheduled</h3>
              <p className="text-[#9a8e8a] text-lg font-light max-w-md mx-auto">We&apos;re planning something special. Check back soon for upcoming events and gatherings.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
