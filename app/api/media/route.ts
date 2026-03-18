// app/api/media/route.ts
import { NextRequest } from 'next/server'
import { successResponse, errorResponse } from '@/lib/api-response'
import { getAllPublicMedia } from '@/services/media.service'

export async function GET(request: NextRequest): Promise<Response> {
  try {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type') ?? undefined
    const page = searchParams.get('page') ? parseInt(searchParams.get('page')!, 10) : 1
    const limit = searchParams.get('limit') ? parseInt(searchParams.get('limit')!, 10) : 20

    const result = await getAllPublicMedia({ type, page, limit })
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
