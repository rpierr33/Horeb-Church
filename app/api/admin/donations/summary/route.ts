// app/api/admin/donations/summary/route.ts
import { auth } from '@/auth'
import { successResponse, errorResponse } from '@/lib/api-response'
import { getDonationSummary } from '@/services/donation.service'

export async function GET(): Promise<Response> {
  const session = await auth()
  if (!session?.user) return errorResponse('Unauthorized', 401)
  try {
    const summary = await getDonationSummary()
    return successResponse(summary)
  } catch (error) {
    console.error('Error fetching donation summary:', error)
    return errorResponse('Failed to fetch donation summary', 500)
  }
}
