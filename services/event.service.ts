// services/event.service.ts
import { db } from '@/lib/db'
import { slugify } from '@/lib/slugify'
import type { Event, Prisma } from '@prisma/client'

export async function getPublishedEvents(options?: { featured?: boolean; limit?: number }): Promise<Event[]> {
  const where: Prisma.EventWhereInput = { published: true }
  if (options?.featured) where.featured = true
  return db.event.findMany({
    where,
    orderBy: { eventDate: 'desc' },
    take: options?.limit,
    include: { mediaAssets: false },
  })
}

export async function getEventBySlug(slug: string): Promise<(Event & { mediaAssets: import('@prisma/client').MediaAsset[] }) | null> {
  return db.event.findUnique({
    where: { slug },
    include: { mediaAssets: { orderBy: { createdAt: 'asc' } } },
  })
}

export async function getAllEvents(): Promise<Event[]> {
  return db.event.findMany({ orderBy: { eventDate: 'desc' } })
}

export async function getEventById(id: string): Promise<Event | null> {
  return db.event.findUnique({ where: { id }, include: { mediaAssets: { orderBy: { createdAt: 'asc' } } } })
}

export async function createEvent(data: {
  title: string
  description: string
  shortDescription: string
  eventDate: Date
  location?: string | null
  coverImageUrl?: string | null
  featured?: boolean
  published?: boolean
  createdById: string
}): Promise<Event> {
  let slug = slugify(data.title)
  const existing = await db.event.findUnique({ where: { slug } })
  if (existing) {
    slug = `${slug}-${Date.now()}`
  }
  return db.event.create({
    data: {
      ...data,
      slug,
      eventDate: new Date(data.eventDate),
    },
  })
}

export async function updateEvent(id: string, data: Partial<{
  title: string
  description: string
  shortDescription: string
  eventDate: Date | string
  location: string | null
  coverImageUrl: string | null
  featured: boolean
  published: boolean
}>): Promise<Event> {
  const updateData: Prisma.EventUpdateInput = { ...data }
  if (data.title) {
    let slug = slugify(data.title)
    const existing = await db.event.findFirst({ where: { slug, NOT: { id } } })
    if (existing) {
      slug = `${slug}-${Date.now()}`
    }
    updateData.slug = slug
  }
  if (data.eventDate) {
    updateData.eventDate = new Date(data.eventDate as string)
  }
  return db.event.update({ where: { id }, data: updateData })
}

export async function deleteEvent(id: string): Promise<void> {
  await db.$transaction([
    db.mediaAsset.deleteMany({ where: { eventId: id } }),
    db.event.delete({ where: { id } }),
  ])
}

export async function getEventCount(): Promise<number> {
  return db.event.count()
}
