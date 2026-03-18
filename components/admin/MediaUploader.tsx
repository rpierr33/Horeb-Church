// components/admin/MediaUploader.tsx
'use client'

import React, { useState, useRef } from 'react'
import Button from '@/components/shared/Button'

interface MediaUploaderProps {
  onUploadComplete: () => void
  eventId?: string
  accept?: 'image' | 'video' | 'all'
}

const IMAGE_MAX_SIZE = 10 * 1024 * 1024
const VIDEO_MAX_SIZE = 200 * 1024 * 1024
const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
const VIDEO_TYPES = ['video/mp4', 'video/mov', 'video/avi', 'video/quicktime']

export default function MediaUploader({ onUploadComplete, eventId, accept = 'all' }: MediaUploaderProps): React.ReactElement {
  const [uploading, setUploading] = useState<boolean>(false)
  const [progress, setProgress] = useState<number>(0)
  const [error, setError] = useState<string>('')
  const fileRef = useRef<HTMLInputElement>(null)

  const acceptTypes = accept === 'image'
    ? IMAGE_TYPES.join(',')
    : accept === 'video'
    ? VIDEO_TYPES.join(',')
    : [...IMAGE_TYPES, ...VIDEO_TYPES].join(',')

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>): Promise<void> {
    const file = e.target.files?.[0]
    if (!file) return
    setError('')

    const isVideo = VIDEO_TYPES.includes(file.type)
    const isImage = IMAGE_TYPES.includes(file.type)

    if (!isImage && !isVideo) {
      setError('Unsupported file type. Use JPEG, PNG, WebP, GIF for images or MP4, MOV, AVI for videos.')
      return
    }

    if (isImage && file.size > IMAGE_MAX_SIZE) {
      setError('Image must be under 10MB.')
      return
    }
    if (isVideo && file.size > VIDEO_MAX_SIZE) {
      setError('Video must be under 200MB.')
      return
    }

    setUploading(true)
    setProgress(0)

    try {
      const signRes = await fetch('/api/admin/media/sign', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ folder: 'horeb-church' }),
      })
      const signData = await signRes.json()
      if (!signData.success) throw new Error(signData.error)

      const { signature, timestamp, cloudName, apiKey, folder } = signData.data

      const formData = new FormData()
      formData.append('file', file)
      formData.append('signature', signature)
      formData.append('timestamp', String(timestamp))
      formData.append('api_key', apiKey)
      formData.append('folder', folder)

      const resourceType = isVideo ? 'video' : 'image'
      const uploadUrl = `https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/upload`

      const xhr = new XMLHttpRequest()
      xhr.open('POST', uploadUrl)

      xhr.upload.onprogress = (ev) => {
        if (ev.lengthComputable) {
          setProgress(Math.round((ev.loaded / ev.total) * 100))
        }
      }

      const cloudinaryResult = await new Promise<Record<string, unknown>>((resolve, reject) => {
        xhr.onload = () => {
          if (xhr.status >= 200 && xhr.status < 300) {
            resolve(JSON.parse(xhr.responseText))
          } else {
            reject(new Error('Upload failed'))
          }
        }
        xhr.onerror = () => reject(new Error('Upload failed'))
        xhr.send(formData)
      })

      const metaRes = await fetch('/api/admin/media', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          providerAssetId: cloudinaryResult.public_id,
          url: cloudinaryResult.secure_url,
          thumbnailUrl: isVideo
            ? (cloudinaryResult.secure_url as string).replace(/\.[^.]+$/, '.jpg')
            : cloudinaryResult.secure_url,
          type: isVideo ? 'video' : 'image',
          title: file.name.replace(/\.[^.]+$/, ''),
          mimeType: file.type,
          fileSize: file.size,
          eventId: eventId ?? null,
        }),
      })
      const metaData = await metaRes.json()
      if (!metaData.success) throw new Error(metaData.error)

      onUploadComplete()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed')
    } finally {
      setUploading(false)
      setProgress(0)
      if (fileRef.current) fileRef.current.value = ''
    }
  }

  return (
    <div className="border-2 border-dashed border-stone-300 rounded-xl p-6 text-center">
      <input
        ref={fileRef}
        type="file"
        accept={acceptTypes}
        onChange={handleUpload}
        disabled={uploading}
        className="hidden"
        id="media-upload"
      />
      {uploading ? (
        <div className="space-y-3">
          <p className="text-sm text-stone-600">Uploading... {progress}%</p>
          <div className="w-full bg-stone-200 rounded-full h-2">
            <div
              className="bg-amber-700 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      ) : (
        <label htmlFor="media-upload" className="cursor-pointer">
          <div className="space-y-2">
            <svg className="mx-auto h-10 w-10 text-stone-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            <p className="text-sm text-stone-600">Click to upload or drag and drop</p>
            <p className="text-xs text-stone-400">Images up to 10MB, Videos up to 200MB</p>
          </div>
        </label>
      )}
      {error && <p className="text-red-600 text-sm mt-2">{error}</p>}
    </div>
  )
}
