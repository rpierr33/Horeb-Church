// services/media.service.ts
import { db } from '@/lib/db'
import type { MediaAsset, Prisma } from '@prisma/client'

export async function createMediaAsset(data: {
  providerAssetId: string
  url: string
  thumbnailUrl?: string | null
  type: string
  title?: string | null
  caption?: string | null
  eventId?: string | null
  mimeType?: string | null
  fileSize?: number | null
  featured?: boolean
  uploadedById: string
}): Promise<MediaAsset> {
  return db.mediaAsset.create({ data })
}

export async function getMediaAssets(options?: {
  eventId?: string
  type?: string
  page?: number
  limit?: number
}): Promise<{ items: MediaAsset[]; total: number }> {
  const page = options?.page ?? 1
  const limit = options?.limit ?? 20
  const where: Prisma.MediaAssetWhereInput = {}
  if (options?.eventId) where.eventId = options.eventId
  if (options?.type) where.type = options.type

  const [items, total] = await Promise.all([
    db.mediaAsset.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
      include: { event: { select: { id: true, title: true } } },
    }),
    db.mediaAsset.count({ where }),
  ])
  return { items, total }
}

export async function getMediaAssetById(id: string): Promise<MediaAsset | null> {
  return db.mediaAsset.findUnique({ where: { id } })
}

export async function updateMediaAsset(id: string, data: Partial<{
  title: string | null
  caption: string | null
  featured: boolean
  eventId: string | null
}>): Promise<MediaAsset> {
  return db.mediaAsset.update({ where: { id }, data })
}

export async function deleteMediaAsset(id: string): Promise<void> {
  await db.mediaAsset.delete({ where: { id } })
}

export async function getMediaAssetsByEventId(eventId: string): Promise<MediaAsset[]> {
  return db.mediaAsset.findMany({ where: { eventId }, orderBy: { createdAt: 'asc' } })
}

export async function getFeaturedMedia(limit: number = 6): Promise<MediaAsset[]> {
  return db.mediaAsset.findMany({
    where: { featured: true },
    orderBy: { createdAt: 'desc' },
    take: limit,
  })
}

export async function getRecentMedia(limit: number = 5): Promise<MediaAsset[]> {
  return db.mediaAsset.findMany({
    orderBy: { createdAt: 'desc' },
    take: limit,
  })
}

export async function getMediaCount(type?: string): Promise<number> {
  const where: Prisma.MediaAssetWhereInput = {}
  if (type) where.type = type
  return db.mediaAsset.count({ where })
}

export async function getAllPublicMedia(options?: {
  type?: string
  page?: number
  limit?: number
}): Promise<{ items: MediaAsset[]; total: number }> {
  const page = options?.page ?? 1
  const limit = options?.limit ?? 20
  const where: Prisma.MediaAssetWhereInput = {}
  if (options?.type) where.type = options.type

  const [items, total] = await Promise.all([
    db.mediaAsset.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
    }),
    db.mediaAsset.count({ where }),
  ])
  return { items, total }
}
