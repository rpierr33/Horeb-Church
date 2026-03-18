// components/public/MediaGrid.tsx
'use client'

import React, { useState } from 'react'
import type { MediaAsset } from '@/types'
import Lightbox from './Lightbox'

interface MediaGridProps {
  assets: MediaAsset[]
}

export default function MediaGrid({ assets }: MediaGridProps): React.ReactElement {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const imageAssets = assets.filter((a) => a.type === 'image')

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {imageAssets.map((asset, index) => (
          <button
            key={asset.id}
            onClick={() => setLightboxIndex(index)}
            className="aspect-square rounded-lg overflow-hidden group relative focus:outline-none focus:ring-2 focus:ring-[#C9A84C]"
          >
            <img
              src={asset.thumbnailUrl ?? asset.url}
              alt={asset.title ?? asset.caption ?? 'Church photo'}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
          </button>
        ))}
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          images={imageAssets.map((a) => ({ url: a.url, title: a.title ?? a.caption ?? '' }))}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </>
  )
}
