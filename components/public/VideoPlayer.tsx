// components/public/VideoPlayer.tsx
import React from 'react'
import type { MediaAsset } from '@/types'

interface VideoPlayerProps {
  asset: MediaAsset
}

export default function VideoPlayer({ asset }: VideoPlayerProps): React.ReactElement {
  return (
    <div className="bg-black rounded-xl overflow-hidden">
      <video
        controls
        preload="metadata"
        className="w-full aspect-video"
        poster={asset.thumbnailUrl ?? undefined}
      >
        <source src={asset.url} type={asset.mimeType ?? 'video/mp4'} />
        Your browser does not support the video tag.
      </video>
      {(asset.title || asset.caption) && (
        <div className="p-3 bg-stone-900">
          {asset.title && <p className="text-white text-sm font-medium">{asset.title}</p>}
          {asset.caption && <p className="text-white/60 text-xs mt-1">{asset.caption}</p>}
        </div>
      )}
    </div>
  )
}
