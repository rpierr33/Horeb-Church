// app/(public)/media/page.tsx
'use client'

import React, { useState, useEffect, useCallback } from 'react'
import MediaGrid from '@/components/public/MediaGrid'
import VideoPlayer from '@/components/public/VideoPlayer'
import Spinner from '@/components/shared/Spinner'
import type { MediaAsset } from '@/types'

type TabType = 'photos' | 'videos'

export default function MediaPage(): React.ReactElement {
  const [tab, setTab] = useState<TabType>('photos')
  const [assets, setAssets] = useState<MediaAsset[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [page, setPage] = useState<number>(1)
  const [hasMore, setHasMore] = useState<boolean>(false)

  const fetchMedia = useCallback(async (mediaType: string, pageNum: number, append: boolean): Promise<void> => {
    setLoading(true)
    try {
      const type = mediaType === 'photos' ? 'image' : 'video'
      const res = await fetch(`/api/media?type=${type}&page=${pageNum}&limit=20`)
      const data = await res.json()
      if (data.success) {
        const items = data.data.items ?? []
        setAssets(append ? (prev) => [...prev, ...items] : items)
        setHasMore(items.length === 20)
      }
    } catch {
      // Fallback
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    setPage(1)
    setAssets([])
    fetchMedia(tab, 1, false)
  }, [tab, fetchMedia])

  function loadMore(): void {
    const nextPage = page + 1
    setPage(nextPage)
    fetchMedia(tab, nextPage, true)
  }

  const videoAssets = assets.filter((a) => a.type === 'video')

  return (
    <>
      {/* Hero */}
      <section className="relative pt-20 pb-16 sm:pt-32 sm:pb-24 bg-[#1a0a0e] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(139,26,26,0.3)_0%,_transparent_60%)]" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-12 bg-[#D4AF37]/40" />
            <span className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase font-medium">Gallery</span>
            <div className="h-px w-12 bg-[#D4AF37]/40" />
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white">Media</h1>
        </div>
      </section>

      <section className="bg-[#faf8f5] py-24 sm:py-32">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Tabs */}
          <div className="flex justify-center gap-1 mb-12">
            <button
              onClick={() => setTab('photos')}
              className={`px-8 py-3 text-xs font-medium tracking-[0.2em] uppercase transition-all duration-200 ${
                tab === 'photos' ? 'bg-[#1a0a0e] text-[#D4AF37]' : 'bg-white text-[#6b5e5a] border border-stone-200 hover:border-[#D4AF37]/30'
              }`}
            >
              Photos
            </button>
            <button
              onClick={() => setTab('videos')}
              className={`px-8 py-3 text-xs font-medium tracking-[0.2em] uppercase transition-all duration-200 ${
                tab === 'videos' ? 'bg-[#1a0a0e] text-[#D4AF37]' : 'bg-white text-[#6b5e5a] border border-stone-200 hover:border-[#D4AF37]/30'
              }`}
            >
              Videos
            </button>
          </div>

          {loading && assets.length === 0 ? (
            <Spinner className="py-16" />
          ) : assets.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-[#9a8e8a] text-lg font-light">No {tab} available yet. Check back soon.</p>
            </div>
          ) : tab === 'photos' ? (
            <MediaGrid assets={assets} />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {videoAssets.map((asset) => (
                <VideoPlayer key={asset.id} asset={asset} />
              ))}
            </div>
          )}

          {hasMore && (
            <div className="text-center mt-12">
              <button
                onClick={loadMore}
                disabled={loading}
                className="px-10 py-3 text-xs font-medium tracking-[0.2em] uppercase text-[#4a3f3b] border border-stone-300 hover:border-[#D4AF37]/50 transition-all disabled:opacity-50"
              >
                {loading ? 'Loading...' : 'Load More'}
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
