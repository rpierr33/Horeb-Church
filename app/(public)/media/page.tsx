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
          <div className="section-label mb-6">
            <span>Gallery</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white animate-fade-in-up">Media</h1>
          <p className="text-white/40 text-lg font-light mt-4 animate-fade-in-up-delay-1">Photos and videos from our community</p>
        </div>
      </section>

      <section className="bg-[#faf8f5] py-24 sm:py-32">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Tabs */}
          <div className="flex justify-center mb-14">
            <div className="inline-flex bg-white border border-stone-200 p-1 shadow-sm">
              {(['photos', 'videos'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`relative px-10 py-3 text-xs font-medium tracking-[0.2em] uppercase transition-all duration-300 font-[family-name:var(--font-inter)] ${
                    tab === t
                      ? 'bg-[#1a0a0e] text-[#D4AF37] shadow-md'
                      : 'text-[#6b5e5a] hover:text-[#1a0a0e]'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {t === 'photos' ? (
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    ) : (
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                    )}
                    {t}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {loading && assets.length === 0 ? (
            <div className="py-20">
              <Spinner className="py-16" />
            </div>
          ) : assets.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-20 h-20 mx-auto mb-8 border border-[#D4AF37]/20 flex items-center justify-center">
                {tab === 'photos' ? (
                  <svg className="w-8 h-8 text-[#D4AF37]/40" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                ) : (
                  <svg className="w-8 h-8 text-[#D4AF37]/40" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                )}
              </div>
              <h3 className="text-2xl font-bold text-[#1a0a0e] mb-3">No {tab === 'photos' ? 'Photos' : 'Videos'} Yet</h3>
              <p className="text-[#9a8e8a] text-lg font-light max-w-md mx-auto">Content is being added regularly. Check back soon.</p>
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
            <div className="text-center mt-14">
              <button
                onClick={loadMore}
                disabled={loading}
                className="group inline-flex items-center gap-3 px-10 py-3 text-xs font-medium tracking-[0.2em] uppercase text-[#4a3f3b] border border-stone-300 hover:border-[#D4AF37]/50 hover:text-[#1a0a0e] transition-all duration-300 disabled:opacity-50 font-[family-name:var(--font-inter)]"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                    Loading...
                  </>
                ) : (
                  <>
                    Load More
                    <svg className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7" /></svg>
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
