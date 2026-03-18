// app/admin/events/page.tsx
'use client'

import React, { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import Button from '@/components/shared/Button'
import Badge from '@/components/shared/Badge'
import ConfirmModal from '@/components/admin/ConfirmModal'
import Spinner from '@/components/shared/Spinner'
import Toast from '@/components/shared/Toast'
import type { Event } from '@/types'

export default function AdminEventsPage(): React.ReactElement {
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [deleting, setDeleting] = useState<boolean>(false)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null)

  const fetchEvents = useCallback(async (): Promise<void> => {
    try {
      const res = await fetch('/api/admin/events')
      const data = await res.json()
      if (data.success) setEvents(data.data)
    } catch {
      setToast({ message: 'Failed to load events', type: 'error' })
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchEvents() }, [fetchEvents])

  async function handleDelete(): Promise<void> {
    if (!deleteId) return
    setDeleting(true)
    try {
      const res = await fetch(`/api/admin/events/${deleteId}`, { method: 'DELETE' })
      const data = await res.json()
      if (data.success) {
        setEvents((prev) => prev.filter((e) => e.id !== deleteId))
        setToast({ message: 'Event deleted', type: 'success' })
      } else {
        setToast({ message: data.error || 'Delete failed', type: 'error' })
      }
    } catch {
      setToast({ message: 'Delete failed', type: 'error' })
    } finally {
      setDeleting(false)
      setDeleteId(null)
    }
  }

  if (loading) return <Spinner className="py-16" />

  return (
    <div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      {deleteId && (
        <ConfirmModal
          title="Delete Event"
          message="This will permanently delete this event and all associated media. This cannot be undone."
          onConfirm={handleDelete}
          onCancel={() => setDeleteId(null)}
          loading={deleting}
          confirmLabel="Delete"
        />
      )}

      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-stone-800">Events</h1>
        <Link href="/admin/events/new">
          <Button>Create Event</Button>
        </Link>
      </div>

      {events.length === 0 ? (
        <div className="bg-white rounded-xl border border-stone-200 p-8 text-center">
          <p className="text-stone-500">No events yet. Create your first event.</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-stone-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-stone-200 bg-stone-50">
                  <th className="text-left py-3 px-4 font-medium text-stone-600">Title</th>
                  <th className="text-left py-3 px-4 font-medium text-stone-600">Date</th>
                  <th className="text-center py-3 px-4 font-medium text-stone-600">Published</th>
                  <th className="text-center py-3 px-4 font-medium text-stone-600">Featured</th>
                  <th className="text-right py-3 px-4 font-medium text-stone-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {events.map((event) => (
                  <tr key={event.id} className="border-b border-stone-100 hover:bg-stone-50">
                    <td className="py-3 px-4 text-stone-800 font-medium">{event.title}</td>
                    <td className="py-3 px-4 text-stone-600">{new Date(event.eventDate).toLocaleDateString()}</td>
                    <td className="py-3 px-4 text-center">
                      <Badge variant={event.published ? 'success' : 'default'}>
                        {event.published ? 'Published' : 'Draft'}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 text-center">
                      {event.featured && <Badge variant="info">Featured</Badge>}
                    </td>
                    <td className="py-3 px-4 text-right space-x-2">
                      <Link href={`/admin/events/${event.id}/edit`} className="text-amber-700 hover:text-amber-800 text-sm font-medium">
                        Edit
                      </Link>
                      <button onClick={() => setDeleteId(event.id)} className="text-red-600 hover:text-red-700 text-sm font-medium">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
