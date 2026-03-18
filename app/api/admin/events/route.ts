// app/api/admin/events/route.ts
import { NextRequest } from 'next/server'
import { auth } from '@/auth'
import { successResponse, errorResponse } from '@/lib/api-response'
import { eventCreateSchema } from '@/lib/validations'
import { getAllEvents, createEvent } from '@/services/event.service'

export async function GET(): Promise<Response> {
  const session = await auth()
  if (!session?.user) return errorResponse('Unauthorized', 401)
  try {
    const events = await getAllEvents()
    return successResponse(events)
  } catch (error) {
    console.error('Error fetching events:', error)
    return errorResponse('Failed to fetch events', 500)
  }
}

export async function POST(request: NextRequest): Promise<Response> {
  const session = await auth()
  if (!session?.user) return errorResponse('Unauthorized', 401)
  try {
    const body = await request.json()
    const parsed = eventCreateSchema.safeParse(body)
    if (!parsed.success) {
      return errorResponse(parsed.error.issues[0].message)
    }
    const event = await createEvent({
      ...parsed.data,
      eventDate: new Date(parsed.data.eventDate),
      createdById: session.user.id!,
    })
    return successResponse(event, 201)
  } catch (error) {
    console.error('Error creating event:', error)
    return errorResponse('Failed to create event', 500)
  }
}
