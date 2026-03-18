// app/api/admin/media/sign/route.ts
import { NextRequest } from 'next/server'
import { auth } from '@/auth'
import { successResponse, errorResponse } from '@/lib/api-response'
import { mediaSignSchema } from '@/lib/validations'
import { cloudinary } from '@/lib/cloudinary'

export async function POST(request: NextRequest): Promise<Response> {
  const session = await auth()
  if (!session?.user) return errorResponse('Unauthorized', 401)
  try {
    const body = await request.json()
    const parsed = mediaSignSchema.safeParse(body)
    if (!parsed.success) {
      return errorResponse(parsed.error.issues[0].message)
    }

    const timestamp = Math.round(Date.now() / 1000)
    const folder = parsed.data.folder ?? 'horeb-church'

    const paramsToSign: Record<string, string | number> = {
      timestamp,
      folder,
    }
    if (parsed.data.eager) {
      paramsToSign.eager = parsed.data.eager
    }

    const signature = cloudinary.utils.api_sign_request(
      paramsToSign,
      process.env.CLOUDINARY_API_SECRET!
    )

    return successResponse({
      signature,
      timestamp,
      cloudName: process.env.CLOUDINARY_CLOUD_NAME!,
      apiKey: process.env.CLOUDINARY_API_KEY!,
      folder,
    })
  } catch (error) {
    console.error('Error generating signature:', error)
    return errorResponse('Failed to generate upload signature', 500)
  }
}
