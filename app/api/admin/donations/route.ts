// app/api/admin/donations/route.ts
import { NextRequest } from 'next/server'
import { auth } from '@/auth'
import { successResponse, errorResponse } from '@/lib/api-response'
import { getDonations } from '@/services/donation.service'

export async function GET(request: NextRequest): Promise<Response> {
  const session = await auth()
  if (!session?.user) return errorResponse('Unauthorized', 401)
  try {
    const { searchParams } = new URL(request.url)
    const startDate = searchParams.get('startDate') ?? undefined
    const endDate = searchParams.get('endDate') ?? undefined
    const page = searchParams.get('page') ? parseInt(searchParams.get('page')!, 10) : 1
    const limit = searchParams.get('limit') ? parseInt(searchParams.get('limit')!, 10) : 25

    const result = await getDonations({ startDate, endDate, page, limit })
    return successResponse({
      ...result,
      page,
      limit,
      totalPages: Math.ceil(result.total / limit),
    })
  } catch (error) {
    console.error('Error fetching donations:', error)
    return errorResponse('Failed to fetch donations', 500)
  }
}
