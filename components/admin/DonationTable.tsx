// components/admin/DonationTable.tsx
import React from 'react'
import Badge from '@/components/shared/Badge'
import type { Donation } from '@/types'

interface DonationTableProps {
  donations: Donation[]
}

function formatCents(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`
}

export default function DonationTable({ donations }: DonationTableProps): React.ReactElement {
  if (donations.length === 0) {
    return <p className="text-stone-500 text-sm text-center py-8">No donations found.</p>
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-stone-200">
            <th className="text-left py-3 px-3 font-medium text-stone-600">Date</th>
            <th className="text-left py-3 px-3 font-medium text-stone-600">Donor</th>
            <th className="text-left py-3 px-3 font-medium text-stone-600">Email</th>
            <th className="text-right py-3 px-3 font-medium text-stone-600">Amount</th>
            <th className="text-center py-3 px-3 font-medium text-stone-600">Status</th>
          </tr>
        </thead>
        <tbody>
          {donations.map((d) => (
            <tr key={d.id} className="border-b border-stone-100 hover:bg-stone-50">
              <td className="py-3 px-3 text-stone-700">
                {new Date(d.createdAt).toLocaleDateString()}
              </td>
              <td className="py-3 px-3 text-stone-700">{d.donorName || 'Anonymous'}</td>
              <td className="py-3 px-3 text-stone-500">{d.donorEmail || '—'}</td>
              <td className="py-3 px-3 text-right font-medium text-stone-800">
                {formatCents(d.amount)}
              </td>
              <td className="py-3 px-3 text-center">
                <Badge variant={d.paymentStatus === 'completed' ? 'success' : d.paymentStatus === 'pending' ? 'warning' : 'danger'}>
                  {d.paymentStatus}
                </Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
