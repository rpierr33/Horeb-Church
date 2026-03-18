// app/api/admin/content/[key]/route.ts
import { NextRequest } from 'next/server'
import { auth } from '@/auth'
import { successResponse, errorResponse } from '@/lib/api-response'
import { contentUpdateSchema } from '@/lib/validations'
import { upsertContent } from '@/services/content.service'

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ key: string }> }
): Promise<Response> {
  const session = await auth()
  if (!session?.user) return errorResponse('Unauthorized', 401)
  try {
    const { key } = await params
    const body = await request.json()
    const parsed = contentUpdateSchema.safeParse(body)
    if (!parsed.success) {
      return errorResponse(parsed.error.issues[0].message)
    }
    const content = await upsertContent(key, parsed.data.value, session.user.id!)
    return successResponse(content)
  } catch (error) {
    console.error('Error updating content:', error)
    return errorResponse('Failed to update content', 500)
  }
}
