// app/(public)/loading.tsx
import React from 'react'
import Spinner from '@/components/shared/Spinner'

export default function PublicLoading(): React.ReactElement {
  return <Spinner size="lg" className="py-24" />
}
