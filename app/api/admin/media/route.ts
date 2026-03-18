// app/api/admin/media/route.ts
import { NextRequest } from 'next/server'
import { auth } from '@/auth'
import { successResponse, errorResponse } from '@/lib/api-response'
import { mediaCreateSchema } from '@/lib/validations'
import { createMediaAsset, getMediaAssets } from '@/services/media.service'

export async function POST(request: NextRequest): Promise<Response> {
  const session = await auth()
  if (!session?.user) return errorResponse('Unauthorized', 401)
  try {
    const body = await request.json()
    const parsed = mediaCreateSchema.safeParse(body)
    if (!parsed.success) {
      return errorResponse(parsed.error.issues[0].message)
    }
    const asset = await createMediaAsset({
      ...parsed.data,
      uploadedById: session.user.id!,
    })
    return successResponse(asset, 201)
  } catch (error) {
    console.error('Error creating media asset:', error)
    return errorResponse('Failed to create media asset', 500)
  }
}

export async function GET(request: NextRequest): Promise<Response> {
  const session = await auth()
  if (!session?.user) return errorResponse('Unauthorized', 401)
  try {
    const { searchParams } = new URL(request.url)
    const eventId = searchParams.get('eventId') ?? undefined
    const type = searchParams.get('type') ?? undefined
    const page = searchParams.get('page') ? parseInt(searchParams.get('page')!, 10) : 1
    const limit = searchParams.get('limit') ? parseInt(searchParams.get('limit')!, 10) : 20

    const result = await getMediaAssets({ eventId, type, page, limit })
    return successResponse({
      ...result,
      page,
      limit,
      totalPages: Math.ceil(result.total / limit),
    })
  } catch (error) {
    console.error('Error fetching media:', error)
    return errorResponse('Failed to fetch media', 500)
  }
}
