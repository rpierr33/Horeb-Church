// services/donation.service.ts
import { db } from '@/lib/db'
import type { Donation, Prisma } from '@prisma/client'
import type { DonationSummary } from '@/types'

export async function createDonation(data: {
  amount: number
  currency?: string
  paymentStatus: string
  providerPaymentIntentId?: string | null
  donorName?: string | null
  donorEmail?: string | null
  message?: string | null
}): Promise<Donation> {
  return db.donation.create({ data })
}

export async function updateDonationByPaymentIntent(
  providerPaymentIntentId: string,
  data: Partial<{
    paymentStatus: string
    donorName: string | null
    donorEmail: string | null
    amount: number
    message: string | null
  }>
): Promise<Donation> {
  return db.donation.upsert({
    where: { providerPaymentIntentId },
    update: data,
    create: {
      providerPaymentIntentId,
      amount: data.amount ?? 0,
      paymentStatus: data.paymentStatus ?? 'completed',
      donorName: data.donorName,
      donorEmail: data.donorEmail,
      message: data.message,
    },
  })
}

export async function getDonations(options?: {
  startDate?: string
  endDate?: string
  page?: number
  limit?: number
}): Promise<{ items: Donation[]; total: number }> {
  const page = options?.page ?? 1
  const limit = options?.limit ?? 25
  const where: Prisma.DonationWhereInput = {}

  if (options?.startDate || options?.endDate) {
    where.createdAt = {}
    if (options?.startDate) where.createdAt.gte = new Date(options.startDate)
    if (options?.endDate) where.createdAt.lte = new Date(options.endDate)
  }

  const [items, total] = await Promise.all([
    db.donation.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
    }),
    db.donation.count({ where }),
  ])
  return { items, total }
}

export async function getDonationSummary(): Promise<DonationSummary> {
  const thirtyDaysAgo = new Date()
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

  const [allCompleted, last30] = await Promise.all([
    db.donation.aggregate({
      where: { paymentStatus: 'completed' },
      _sum: { amount: true },
      _count: true,
    }),
    db.donation.aggregate({
      where: {
        paymentStatus: 'completed',
        createdAt: { gte: thirtyDaysAgo },
      },
      _sum: { amount: true },
      _count: true,
    }),
  ])

  return {
    totalAmount: allCompleted._sum.amount ?? 0,
    totalCount: allCompleted._count,
    last30DaysAmount: last30._sum.amount ?? 0,
    last30DaysCount: last30._count,
  }
}

export async function getRecentDonations(limit: number = 5): Promise<Donation[]> {
  return db.donation.findMany({
    where: { paymentStatus: 'completed' },
    orderBy: { createdAt: 'desc' },
    take: limit,
  })
}

export async function getCompletedDonationCount(): Promise<number> {
  return db.donation.count({ where: { paymentStatus: 'completed' } })
}
