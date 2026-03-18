// app/admin/media/page.tsx
'use client'

import React, { useState, useEffect, useCallback } from 'react'
import MediaUploader from '@/components/admin/MediaUploader'
import ConfirmModal from '@/components/admin/ConfirmModal'
import Spinner from '@/components/shared/Spinner'
import Toast from '@/components/shared/Toast'
import type { MediaAsset } from '@/types'

export default function AdminMediaPage(): React.ReactElement {
  const [assets, setAssets] = useState<MediaAsset[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [filter, setFilter] = useState<string>('all')
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [deleting, setDeleting] = useState<boolean>(false)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editTitle, setEditTitle] = useState<string>('')

  const fetchMedia = useCallback(async (): Promise<void> => {
    setLoading(true)
    try {
      const typeParam = filter !== 'all' ? `&type=${filter}` : ''
      const res = await fetch(`/api/admin/media?limit=100${typeParam}`)
      const data = await res.json()
      if (data.success) setAssets(data.data.items)
    } catch {
      setToast({ message: 'Failed to load media', type: 'error' })
    } finally {
      setLoading(false)
    }
  }, [filter])

  useEffect(() => { fetchMedia() }, [fetchMedia])

  async function handleDelete(): Promise<void> {
    if (!deleteId) return
    setDeleting(true)
    try {
      const res = await fetch(`/api/admin/media/${deleteId}`, { method: 'DELETE' })
      const data = await res.json()
      if (data.success) {
        setAssets((prev) => prev.filter((a) => a.id !== deleteId))
        setToast({ message: 'Media deleted', type: 'success' })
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

  async function saveTitle(assetId: string): Promise<void> {
    try {
      const res = await fetch(`/api/admin/media/${assetId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: editTitle }),
      })
      const data = await res.json()
      if (data.success) {
        setAssets((prev) => prev.map((a) => a.id === assetId ? { ...a, title: editTitle } : a))
      }
    } catch {
      // silent fail
    }
    setEditingId(null)
  }

  async function toggleFeatured(asset: MediaAsset): Promise<void> {
    try {
      const res = await fetch(`/api/admin/media/${asset.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ featured: !asset.featured }),
      })
      const data = await res.json()
      if (data.success) {
        setAssets((prev) => prev.map((a) => a.id === asset.id ? { ...a, featured: !a.featured } : a))
      }
    } catch {
      // silent fail
    }
  }

  return (
    <div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      {deleteId && (
        <ConfirmModal
          title="Delete Media"
          message="This will permanently delete this file from Cloudinary and the database."
          onConfirm={handleDelete}
          onCancel={() => setDeleteId(null)}
          loading={deleting}
          confirmLabel="Delete"
        />
      )}

      <h1 className="text-2xl font-bold text-stone-800 mb-6">Media Library</h1>

      <div className="mb-6">
        <MediaUploader onUploadComplete={fetchMedia} />
      </div>

      <div className="flex gap-2 mb-4">
        {['all', 'image', 'video'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              filter === f ? 'bg-amber-700 text-white' : 'bg-stone-200 text-stone-600 hover:bg-stone-300'
            }`}
          >
            {f === 'all' ? 'All' : f === 'image' ? 'Images' : 'Videos'}
          </button>
        ))}
      </div>

      {loading ? (
        <Spinner className="py-8" />
      ) : assets.length === 0 ? (
        <p className="text-stone-500 text-center py-8">No media found.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {assets.map((asset) => (
            <div key={asset.id} className="bg-white rounded-xl border border-stone-200 overflow-hidden group">
              <div className="aspect-square relative">
                {asset.type === 'image' ? (
                  <img src={asset.thumbnailUrl ?? asset.url} alt={asset.title ?? ''} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-stone-800 text-white">
                    <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                  </div>
                )}
                <button
                  onClick={() => setDeleteId(asset.id)}
                  className="absolute top-2 right-2 bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                  aria-label="Delete"
                >
                  &times;
                </button>
              </div>
              <div className="p-3">
                {editingId === asset.id ? (
                  <input
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    onBlur={() => saveTitle(asset.id)}
                    onKeyDown={(e) => e.key === 'Enter' && saveTitle(asset.id)}
                    className="w-full text-xs border border-stone-300 rounded px-2 py-1 focus:outline-none focus:border-amber-600"
                    autoFocus
                  />
                ) : (
                  <p
                    onClick={() => { setEditingId(asset.id); setEditTitle(asset.title ?? '') }}
                    className="text-xs text-stone-700 truncate cursor-pointer hover:text-amber-700"
                    title="Click to edit"
                  >
                    {asset.title || 'Untitled'}
                  </p>
                )}
                <div className="flex items-center justify-between mt-2">
                  <span className="text-[10px] text-stone-400 uppercase">{asset.type}</span>
                  <button
                    onClick={() => toggleFeatured(asset)}
                    className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                      asset.featured ? 'bg-amber-100 text-amber-700' : 'bg-stone-100 text-stone-400'
                    }`}
                  >
                    {asset.featured ? 'Featured' : 'Feature'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
