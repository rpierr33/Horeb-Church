// components/public/EventCard.tsx
import React from 'react'
import Link from 'next/link'
import type { Event } from '@/types'

interface EventCardProps {
  event: Event
}

export default function EventCard({ event }: EventCardProps): React.ReactElement {
  const eventDate = new Date(event.eventDate)
  const month = eventDate.toLocaleDateString('en-US', { month: 'short' }).toUpperCase()
  const day = eventDate.getDate()
  const weekday = eventDate.toLocaleDateString('en-US', { weekday: 'long' })
  const fullDate = eventDate.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })

  return (
    <Link href={`/events/${event.slug}`} className="group block card-hover">
      <div className="bg-white overflow-hidden">
        {/* Image with date badge */}
        <div className="relative">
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
              <span className="text-[#D4AF37] text-5xl font-bold opacity-20">HSDC</span>
            </div>
          )}

          {/* Date Badge */}
          <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-3 py-2 text-center shadow-lg">
            <p className="text-[#D4AF37] text-[10px] tracking-[0.15em] uppercase font-bold font-[family-name:var(--font-inter)] leading-none mb-0.5">{month}</p>
            <p className="text-[#1a0a0e] text-2xl font-bold leading-none">{day}</p>
          </div>

          {/* Featured badge */}
          {event.featured && (
            <div className="absolute top-4 right-4 bg-[#D4AF37] px-2.5 py-1">
              <span className="text-[#1a0a0e] text-[9px] tracking-[0.15em] uppercase font-bold font-[family-name:var(--font-inter)]">Featured</span>
            </div>
          )}

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>

        {/* Content */}
        <div className="p-6">
          <p className="text-[#9a8e8a] text-[11px] tracking-[0.15em] uppercase mb-2 font-[family-name:var(--font-inter)]">
            {weekday} &middot; {fullDate}
          </p>
          <h3 className="text-xl font-bold text-[#1a0a0e] mb-2 group-hover:text-[#8B1A1A] transition-colors leading-tight">
            {event.title}
          </h3>
          <p className="text-[#6b5e5a] text-sm leading-relaxed line-clamp-2">{event.shortDescription}</p>
          {event.location && (
            <div className="mt-4 pt-4 border-t border-stone-100 flex items-center gap-2 text-[#9a8e8a] text-xs font-[family-name:var(--font-inter)]">
              <svg className="w-3.5 h-3.5 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              {event.location}
            </div>
          )}
        </div>
      </div>
    </Link>
  )
}
