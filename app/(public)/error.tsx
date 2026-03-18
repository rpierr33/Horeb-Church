// app/(public)/error.tsx
'use client'

import React from 'react'
import Button from '@/components/shared/Button'

interface ErrorPageProps {
  error: Error
  reset: () => void
}

export default function PublicError({ error, reset }: ErrorPageProps): React.ReactElement {
  return (
    <div className="max-w-lg mx-auto px-4 py-24 text-center">
      <h1 className="text-2xl font-bold text-stone-800 mb-3">Something went wrong</h1>
      <p className="text-stone-600 mb-6">We apologize for the inconvenience. Please try again.</p>
      <Button onClick={reset}>Try Again</Button>
    </div>
  )
}
