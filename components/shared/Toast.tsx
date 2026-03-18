// components/shared/Toast.tsx
'use client'

import React, { useEffect, useState } from 'react'

interface ToastProps {
  message: string
  type?: 'success' | 'error' | 'info'
  onClose: () => void
  duration?: number
}

export default function Toast({ message, type = 'info', onClose, duration = 3000 }: ToastProps): React.ReactElement | null {
  const [visible, setVisible] = useState<boolean>(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false)
      onClose()
    }, duration)
    return () => clearTimeout(timer)
  }, [duration, onClose])

  if (!visible) return null

  const colors: Record<string, string> = {
    success: 'bg-green-50 border-green-500 text-green-800',
    error: 'bg-red-50 border-red-500 text-red-800',
    info: 'bg-blue-50 border-blue-500 text-blue-800',
  }

  return (
    <div className={`fixed top-4 right-4 z-50 flex items-center p-4 rounded-lg border-l-4 shadow-lg ${colors[type]}`}>
      <p className="text-sm font-medium">{message}</p>
      <button onClick={() => { setVisible(false); onClose() }} className="ml-4 text-lg font-bold opacity-60 hover:opacity-100" aria-label="Close notification">
        &times;
      </button>
    </div>
  )
}
