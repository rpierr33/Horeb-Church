// components/admin/SummaryCard.tsx
import React from 'react'

interface SummaryCardProps {
  title: string
  value: string | number
  subtitle?: string
}

export default function SummaryCard({ title, value, subtitle }: SummaryCardProps): React.ReactElement {
  return (
    <div className="bg-white rounded-xl border border-stone-200 p-5">
      <p className="text-xs font-medium text-stone-500 uppercase tracking-wide">{title}</p>
      <p className="text-2xl font-bold text-stone-800 mt-1">{value}</p>
      {subtitle && <p className="text-xs text-stone-400 mt-1">{subtitle}</p>}
    </div>
  )
}
