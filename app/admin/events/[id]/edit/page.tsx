// app/admin/events/[id]/edit/page.tsx
'use client'

import React, { useState, useEffect, useCallback, use } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { eventUpdateSchema } from '@/lib/validations'
import { z } from 'zod'
import Button from '@/components/shared/Button'
import Input from '@/components/shared/Input'
import Textarea from '@/components/shared/Textarea'
import Toast from '@/components/shared/Toast'
import Spinner from '@/components/shared/Spinner'
import MediaUploader from '@/components/admin/MediaUploader'
import type { MediaAsset } from '@/types'

type EventUpdateData = z.infer<typeof eventUpdateSchema>

interface EditEventPageProps {
  params: Promise<{ id: string }>
}

export default function EditEventPage({ params }: EditEventPageProps): React.ReactElement {
  const { id } = use(params)
  const router = useRouter()
  const [loading, setLoading] = useState<boolean>(true)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null)
  const [mediaAssets, setMediaAssets] = useState<MediaAsset[]>([])

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<EventUpdateData>({
    resolver: zodResolver(eventUpdateSchema),
  })

  const fetchEvent = useCallback(async (): Promise<void> => {
    try {
      const res = await fetch(`/api/admin/events/${id}`)
      const data = await res.json()
      if (data.success) {
        const event = data.data
        reset({
          title: event.title,
          shortDescription: event.shortDescription,
          description: event.description,
          eventDate: new Date(event.eventDate).toISOString().slice(0, 16),
          location: event.location ?? '',
          coverImageUrl: event.coverImageUrl ?? '',
          featured: event.featured,
          published: event.published,
        })
        setMediaAssets(event.mediaAssets ?? [])
      }
    } catch {
      setToast({ message: 'Failed to load event', type: 'error' })
    } finally {
      setLoading(false)
    }
  }, [id, reset])

  useEffect(() => { fetchEvent() }, [fetchEvent])

  async function onSubmit(data: EventUpdateData): Promise<void> {
    try {
      const res = await fetch(`/api/admin/events/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const result = await res.json()
      if (result.success) {
        setToast({ message: 'Event updated successfully', type: 'success' })
      } else {
        setToast({ message: result.error || 'Update failed', type: 'error' })
      }
    } catch {
      setToast({ message: 'Update failed', type: 'error' })
    }
  }

  async function handleDeleteMedia(assetId: string): Promise<void> {
    try {
      const res = await fetch(`/api/admin/media/${assetId}`, { method: 'DELETE' })
      const data = await res.json()
      if (data.success) {
        setMediaAssets((prev) => prev.filter((a) => a.id !== assetId))
        setToast({ message: 'Media deleted', type: 'success' })
      }
    } catch {
      setToast({ message: 'Delete failed', type: 'error' })
    }
  }

  if (loading) return <Spinner className="py-16" />

  return (
    <div className="max-w-2xl">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <h1 className="text-2xl font-bold text-stone-800 mb-6">Edit Event</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-xl border border-stone-200 p-6 space-y-5 mb-6">
        <Input label="Title" {...register('title')} error={errors.title?.message} />
        <Input label="Short Description" {...register('shortDescription')} error={errors.shortDescription?.message} />
        <Textarea label="Description" {...register('description')} error={errors.description?.message} rows={5} />
        <Input label="Event Date" type="datetime-local" {...register('eventDate')} />
        <Input label="Location" {...register('location')} />
        <Input label="Cover Image URL" {...register('coverImageUrl')} />

        <div className="flex gap-6">
          <label className="flex items-center gap-2 text-sm text-stone-700">
            <input type="checkbox" {...register('featured')} className="rounded border-stone-300 text-amber-700 focus:ring-amber-600" />
            Featured
          </label>
          <label className="flex items-center gap-2 text-sm text-stone-700">
            <input type="checkbox" {...register('published')} className="rounded border-stone-300 text-amber-700 focus:ring-amber-600" />
            Published
          </label>
        </div>

        <div className="flex gap-3">
          <Button type="submit" loading={isSubmitting}>Save Changes</Button>
          <Button type="button" variant="ghost" onClick={() => router.push('/admin/events')}>Back</Button>
        </div>
      </form>

      <div className="bg-white rounded-xl border border-stone-200 p-6">
        <h2 className="text-lg font-semibold text-stone-800 mb-4">Event Media</h2>
        <MediaUploader eventId={id} onUploadComplete={fetchEvent} />

        {mediaAssets.length > 0 && (
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 mt-4">
            {mediaAssets.map((asset) => (
              <div key={asset.id} className="relative group">
                <div className="aspect-square rounded-lg overflow-hidden bg-stone-200">
                  {asset.type === 'image' ? (
                    <img src={asset.thumbnailUrl ?? asset.url} alt={asset.title ?? ''} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-stone-800 text-white">
                      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                    </div>
                  )}
                </div>
                <button
                  onClick={() => handleDeleteMedia(asset.id)}
                  className="absolute top-1 right-1 bg-red-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                  aria-label="Delete media"
                >
                  &times;
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
