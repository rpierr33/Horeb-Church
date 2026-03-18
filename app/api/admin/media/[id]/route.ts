// app/api/admin/media/[id]/route.ts
import { NextRequest } from 'next/server'
import { auth } from '@/auth'
import { successResponse, errorResponse } from '@/lib/api-response'
import { mediaUpdateSchema } from '@/lib/validations'
import { getMediaAssetById, updateMediaAsset, deleteMediaAsset } from '@/services/media.service'
import { cloudinary } from '@/lib/cloudinary'

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<Response> {
  const session = await auth()
  if (!session?.user) return errorResponse('Unauthorized', 401)
  try {
    const { id } = await params
    const body = await request.json()
    const parsed = mediaUpdateSchema.safeParse(body)
    if (!parsed.success) {
      return errorResponse(parsed.error.issues[0].message)
    }
    const asset = await updateMediaAsset(id, parsed.data)
    return successResponse(asset)
  } catch (error) {
    console.error('Error updating media:', error)
    return errorResponse('Failed to update media asset', 500)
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
    const asset = await getMediaAssetById(id)
    if (!asset) return errorResponse('Media asset not found', 404)

    try {
      await cloudinary.uploader.destroy(asset.providerAssetId, {
        resource_type: asset.type === 'video' ? 'video' : 'image',
      })
    } catch (cloudinaryError) {
      console.error('Cloudinary delete failed:', cloudinaryError)
      return errorResponse('Failed to delete file from storage. Database record preserved.', 500)
    }

    await deleteMediaAsset(id)
    return successResponse({ deleted: true })
  } catch (error) {
    console.error('Error deleting media:', error)
    return errorResponse('Failed to delete media asset', 500)
  }
}
