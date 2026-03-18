// app/api/events/route.ts
import { NextRequest } from 'next/server'
import { successResponse, errorResponse } from '@/lib/api-response'
import { getPublishedEvents } from '@/services/event.service'

export async function GET(request: NextRequest): Promise<Response> {
  try {
    const { searchParams } = new URL(request.url)
    const featured = searchParams.get('featured') === 'true'
    const limit = searchParams.get('limit') ? parseInt(searchParams.get('limit')!, 10) : undefined
    const events = await getPublishedEvents({ featured: featured || undefined, limit })
    return successResponse(events)
  } catch (error) {
    console.error('Error fetching events:', error)
    return errorResponse('Failed to fetch events', 500)
  }
}
