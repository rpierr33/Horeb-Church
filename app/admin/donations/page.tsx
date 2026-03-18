// app/admin/donations/page.tsx
'use client'

import React, { useState, useEffect, useCallback } from 'react'
import DonationTable from '@/components/admin/DonationTable'
import SummaryCard from '@/components/admin/SummaryCard'
import Spinner from '@/components/shared/Spinner'
import Button from '@/components/shared/Button'
import type { Donation, DonationSummary } from '@/types'

export default function AdminDonationsPage(): React.ReactElement {
  const [donations, setDonations] = useState<Donation[]>([])
  const [summary, setSummary] = useState<DonationSummary>({ totalAmount: 0, totalCount: 0, last30DaysAmount: 0, last30DaysCount: 0 })
  const [loading, setLoading] = useState<boolean>(true)
  const [page, setPage] = useState<number>(1)
  const [totalPages, setTotalPages] = useState<number>(1)
  const [startDate, setStartDate] = useState<string>('')
  const [endDate, setEndDate] = useState<string>('')

  const fetchData = useCallback(async (): Promise<void> => {
    setLoading(true)
    try {
      const params = new URLSearchParams({ page: String(page), limit: '25' })
      if (startDate) params.set('startDate', startDate)
      if (endDate) params.set('endDate', endDate)

      const [donationsRes, summaryRes] = await Promise.all([
        fetch(`/api/admin/donations?${params}`),
        fetch('/api/admin/donations/summary'),
      ])
      const donationsData = await donationsRes.json()
      const summaryData = await summaryRes.json()

      if (donationsData.success) {
        setDonations(donationsData.data.items)
        setTotalPages(donationsData.data.totalPages)
      }
      if (summaryData.success) setSummary(summaryData.data)
    } catch {
      // fallback
    } finally {
      setLoading(false)
    }
  }, [page, startDate, endDate])

  useEffect(() => { fetchData() }, [fetchData])

  return (
    <div>
      <h1 className="text-2xl font-bold text-stone-800 mb-6">Donations</h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <SummaryCard title="Total Donations" value={`$${(summary.totalAmount / 100).toFixed(2)}`} subtitle={`${summary.totalCount} total`} />
        <SummaryCard title="Last 30 Days" value={`$${(summary.last30DaysAmount / 100).toFixed(2)}`} subtitle={`${summary.last30DaysCount} donations`} />
      </div>

      <div className="bg-white rounded-xl border border-stone-200 p-5">
        <div className="flex flex-wrap gap-3 mb-4">
          <input
            type="date"
            value={startDate}
            onChange={(e) => { setStartDate(e.target.value); setPage(1) }}
            className="border border-stone-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-amber-600"
            placeholder="Start date"
          />
          <input
            type="date"
            value={endDate}
            onChange={(e) => { setEndDate(e.target.value); setPage(1) }}
            className="border border-stone-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-amber-600"
            placeholder="End date"
          />
          {(startDate || endDate) && (
            <button onClick={() => { setStartDate(''); setEndDate(''); setPage(1) }} className="text-sm text-stone-500 hover:text-stone-700">
              Clear
            </button>
          )}
        </div>

        {loading ? <Spinner className="py-8" /> : <DonationTable donations={donations} />}

        {totalPages > 1 && (
          <div className="flex justify-center gap-2 mt-4">
            <Button size="sm" variant="ghost" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</Button>
            <span className="text-sm text-stone-500 py-1.5">Page {page} of {totalPages}</span>
            <Button size="sm" variant="ghost" disabled={page >= totalPages} onClick={() => setPage(page + 1)}>Next</Button>
          </div>
        )}
      </div>
    </div>
  )
}
