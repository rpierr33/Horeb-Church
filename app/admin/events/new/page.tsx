// app/admin/events/new/page.tsx
'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { eventCreateSchema } from '@/lib/validations'
import { z } from 'zod'
import Button from '@/components/shared/Button'
import Input from '@/components/shared/Input'
import Textarea from '@/components/shared/Textarea'

type EventFormData = z.infer<typeof eventCreateSchema>

export default function CreateEventPage(): React.ReactElement {
  const router = useRouter()
  const [error, setError] = useState<string>('')

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<EventFormData>({
    resolver: zodResolver(eventCreateSchema),
    defaultValues: { featured: false, published: false },
  })

  async function onSubmit(data: EventFormData): Promise<void> {
    setError('')
    try {
      const res = await fetch('/api/admin/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const result = await res.json()
      if (result.success) {
        router.push('/admin/events')
      } else {
        setError(result.error || 'Failed to create event')
      }
    } catch {
      setError('Failed to create event')
    }
  }

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-stone-800 mb-6">Create Event</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-xl border border-stone-200 p-6 space-y-5">
        <Input label="Title" {...register('title')} error={errors.title?.message} placeholder="Event title" />
        <Input label="Short Description" {...register('shortDescription')} error={errors.shortDescription?.message} placeholder="Brief description for cards" />
        <Textarea label="Description" {...register('description')} error={errors.description?.message} rows={5} placeholder="Full event description" />
        <Input label="Event Date" type="datetime-local" {...register('eventDate')} error={errors.eventDate?.message} />
        <Input label="Location (optional)" {...register('location')} placeholder="Event location" />
        <Input label="Cover Image URL (optional)" {...register('coverImageUrl')} placeholder="https://..." />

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

        {error && <p className="text-red-600 text-sm">{error}</p>}

        <div className="flex gap-3">
          <Button type="submit" loading={isSubmitting}>Create Event</Button>
          <Button type="button" variant="ghost" onClick={() => router.back()}>Cancel</Button>
        </div>
      </form>
    </div>
  )
}
