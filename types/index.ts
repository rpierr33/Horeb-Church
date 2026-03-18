// types/index.ts
import type { AdminUser, Event, MediaAsset, Donation, SiteContent } from '@prisma/client'

export type { AdminUser, Event, MediaAsset, Donation, SiteContent }

export type MediaType = 'image' | 'video'

export type PaymentStatus = 'pending' | 'completed' | 'failed'

export type UserRole = 'admin' | 'superadmin'

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface DonationSummary {
  totalAmount: number
  totalCount: number
  last30DaysAmount: number
  last30DaysCount: number
}

export interface CloudinarySignature {
  signature: string
  timestamp: number
  cloudName: string
  apiKey: string
  folder?: string
}

export type EventWithMedia = Event & {
  mediaAssets: MediaAsset[]
}

export type SiteContentMap = Record<string, string>
