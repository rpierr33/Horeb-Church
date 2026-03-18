// app/api/admin/events/[id]/route.ts
import { NextRequest } from 'next/server'
import { auth } from '@/auth'
import { successResponse, errorResponse } from '@/lib/api-response'
import { eventUpdateSchema } from '@/lib/validations'
import { getEventById, updateEvent, deleteEvent } from '@/services/event.service'
import { getMediaAssetsByEventId } from '@/services/media.service'
import { cloudinary } from '@/lib/cloudinary'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<Response> {
  const session = await auth()
  if (!session?.user) return errorResponse('Unauthorized', 401)
  try {
    const { id } = await params
    const event = await getEventById(id)
    if (!event) return errorResponse('Event not found', 404)
    return successResponse(event)
  } catch (error) {
    console.error('Error fetching event:', error)
    return errorResponse('Failed to fetch event', 500)
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<Response> {
  const session = await auth()
  if (!session?.user) return errorResponse('Unauthorized', 401)
  try {
    const { id } = await params
    const body = await request.json()
    const parsed = eventUpdateSchema.safeParse(body)
    if (!parsed.success) {
      return errorResponse(parsed.error.issues[0].message)
    }
    const event = await updateEvent(id, parsed.data)
    return successResponse(event)
  } catch (error) {
    console.error('Error updating event:', error)
    return errorResponse('Failed to update event', 500)
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<Response> {
  const session = await auth()
  if (!session?.user) return errorResponse('Unauthorized', 401)
  try {
    const { id } = await params
    const mediaAssets = await getMediaAssetsByEventId(id)
    for (const asset of mediaAssets) {
      try {
        await cloudinary.uploader.destroy(asset.providerAssetId, {
          resource_type: asset.type === 'video' ? 'video' : 'image',
        })
      } catch (err) {
        console.error(`Failed to delete Cloudinary asset ${asset.providerAssetId}:`, err)
      }
    }
    await deleteEvent(id)
    return successResponse({ deleted: true })
  } catch (error) {
    console.error('Error deleting event:', error)
    return errorResponse('Failed to delete event', 500)
  }
}
