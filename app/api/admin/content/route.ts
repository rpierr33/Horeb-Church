// app/api/admin/content/route.ts
import { auth } from '@/auth'
import { successResponse, errorResponse } from '@/lib/api-response'
import { getAllContent } from '@/services/content.service'

export async function GET(): Promise<Response> {
  const session = await auth()
  if (!session?.user) return errorResponse('Unauthorized', 401)
  try {
    const content = await getAllContent()
    return successResponse(content)
  } catch (error) {
    console.error('Error fetching content:', error)
    return errorResponse('Failed to fetch content', 500)
  }
}
