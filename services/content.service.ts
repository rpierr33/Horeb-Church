// services/content.service.ts
import { db } from '@/lib/db'
import type { SiteContent } from '@prisma/client'
import type { SiteContentMap } from '@/types'

export async function getContentByKey(key: string): Promise<string> {
  const content = await db.siteContent.findUnique({ where: { key } })
  return content?.value ?? ''
}

export async function getAllContent(): Promise<SiteContentMap> {
  const rows = await db.siteContent.findMany()
  const map: SiteContentMap = {}
  for (const row of rows) {
    map[row.key] = row.value
  }
  return map
}

export async function getAllContentRows(): Promise<SiteContent[]> {
  return db.siteContent.findMany({ orderBy: { key: 'asc' } })
}

export async function upsertContent(key: string, value: string, updatedBy?: string): Promise<SiteContent> {
  return db.siteContent.upsert({
    where: { key },
    update: { value, updatedBy },
    create: { key, value, updatedBy },
  })
}

export async function getMultipleContent(keys: string[]): Promise<SiteContentMap> {
  const rows = await db.siteContent.findMany({
    where: { key: { in: keys } },
  })
  const map: SiteContentMap = {}
  for (const row of rows) {
    map[row.key] = row.value
  }
  return map
}
