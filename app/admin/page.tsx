// app/admin/page.tsx
import React from 'react'
import SummaryCard from '@/components/admin/SummaryCard'
import DonationTable from '@/components/admin/DonationTable'
import { getEventCount } from '@/services/event.service'
import { getMediaCount, getRecentMedia } from '@/services/media.service'
import { getDonationSummary, getRecentDonations } from '@/services/donation.service'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Admin Dashboard | HSDC' }
export const dynamic = 'force-dynamic'

export default async function AdminDashboard(): Promise<React.ReactElement> {
  let eventCount = 0
  let photoCount = 0
  let videoCount = 0
  let donationSummary = { totalAmount: 0, totalCount: 0, last30DaysAmount: 0, last30DaysCount: 0 }
  let recentMedia: Awaited<ReturnType<typeof getRecentMedia>> = []
  let recentDonations: Awaited<ReturnType<typeof getRecentDonations>> = []

  try {
    [eventCount, photoCount, videoCount, donationSummary, recentMedia, recentDonations] = await Promise.all([
      getEventCount(),
      getMediaCount('image'),
      getMediaCount('video'),
      getDonationSummary(),
      getRecentMedia(5),
      getRecentDonations(5),
    ])
  } catch {
    // Fallback
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-stone-800 mb-6">Dashboard</h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <SummaryCard title="Total Events" value={eventCount} />
        <SummaryCard title="Photos" value={photoCount} />
        <SummaryCard title="Videos" value={videoCount} />
        <SummaryCard title="Total Donations" value={`$${(donationSummary.totalAmount / 100).toFixed(2)}`} subtitle={`${donationSummary.totalCount} donations`} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-stone-200 p-5">
          <h2 className="text-lg font-semibold text-stone-800 mb-4">Recent Uploads</h2>
          {recentMedia.length === 0 ? (
            <p className="text-stone-500 text-sm">No uploads yet.</p>
          ) : (
            <div className="space-y-3">
              {recentMedia.map((asset) => (
                <div key={asset.id} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg overflow-hidden bg-stone-200 flex-shrink-0">
                    {asset.type === 'image' ? (
                      <img src={asset.thumbnailUrl ?? asset.url} alt={asset.title ?? ''} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-stone-400">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-stone-700 truncate">{asset.title || 'Untitled'}</p>
                    <p className="text-xs text-stone-400">{new Date(asset.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl border border-stone-200 p-5">
          <h2 className="text-lg font-semibold text-stone-800 mb-4">Recent Donations</h2>
          <DonationTable donations={recentDonations} />
        </div>
      </div>
    </div>
  )
}
