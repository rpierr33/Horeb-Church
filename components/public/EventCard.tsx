// components/public/EventCard.tsx
import React from 'react'
import Link from 'next/link'
import type { Event } from '@/types'

interface EventCardProps {
  event: Event
}

export default function EventCard({ event }: EventCardProps): React.ReactElement {
  const formattedDate = new Date(event.eventDate).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })

  const weekday = new Date(event.eventDate).toLocaleDateString('en-US', { weekday: 'long' })

  return (
    <Link href={`/events/${event.slug}`} className="group block">
      <div className="overflow-hidden">
        {event.coverImageUrl ? (
          <div className="aspect-[4/3] overflow-hidden">
            <img
              src={event.coverImageUrl}
              alt={event.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        ) : (
          <div className="aspect-[4/3] bg-gradient-to-br from-[#1a0a0e] to-[#8B1A1A] flex items-center justify-center">
            <span className="text-[#D4AF37] text-5xl font-bold opacity-30">HSDC</span>
          </div>
        )}
      </div>
      <div className="pt-5">
        <p className="text-[#D4AF37] text-[11px] tracking-[0.2em] uppercase font-medium mb-2">
          {weekday} &middot; {formattedDate}
        </p>
        <h3 className="text-xl font-bold text-[#1a0a0e] mb-2 group-hover:text-[#8B1A1A] transition-colors leading-tight">
          {event.title}
        </h3>
        <p className="text-[#6b5e5a] text-sm leading-relaxed line-clamp-2">{event.shortDescription}</p>
        {event.location && (
          <p className="text-[#9a8e8a] text-xs mt-3 flex items-center gap-1.5">
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            {event.location}
          </p>
        )}
      </div>
    </Link>
  )
}
