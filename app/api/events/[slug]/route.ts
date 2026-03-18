// app/api/events/[slug]/route.ts
import { NextRequest } from 'next/server'
import { successResponse, errorResponse } from '@/lib/api-response'
import { getEventBySlug } from '@/services/event.service'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
): Promise<Response> {
  try {
    const { slug } = await params
    const event = await getEventBySlug(slug)
    if (!event) {
      return errorResponse('Event not found', 404)
    }
    if (!event.published) {
      return errorResponse('Event not found', 404)
    }
    return successResponse(event)
  } catch (error) {
    console.error('Error fetching event:', error)
    return errorResponse('Failed to fetch event', 500)
  }
}
