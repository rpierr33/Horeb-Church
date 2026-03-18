// app/(public)/donate/page.tsx
'use client'

import React, { useState } from 'react'
import Button from '@/components/shared/Button'
import Input from '@/components/shared/Input'
import Textarea from '@/components/shared/Textarea'

const PRESET_AMOUNTS = [2500, 5000, 10000, 25000]

export default function DonatePage(): React.ReactElement {
  const [amount, setAmount] = useState<number>(5000)
  const [customAmount, setCustomAmount] = useState<string>('')
  const [donorName, setDonorName] = useState<string>('')
  const [donorEmail, setDonorEmail] = useState<string>('')
  const [message, setMessage] = useState<string>('')
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>('')

  const selectedAmount = customAmount ? Math.round(parseFloat(customAmount) * 100) : amount

  async function handleSubmit(e: React.FormEvent): Promise<void> {
    e.preventDefault()
    setError('')

    if (!selectedAmount || selectedAmount < 100) {
      setError('Minimum donation is $1.00')
      return
    }
    if (selectedAmount > 5000000) {
      setError('Maximum donation is $50,000')
      return
    }

    setLoading(true)
    try {
      const res = await fetch('/api/donate/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: selectedAmount,
          donorName: donorName || undefined,
          donorEmail: donorEmail || undefined,
          message: message || undefined,
        }),
      })
      const data = await res.json()
      if (!data.success) {
        setError(data.error || 'Something went wrong')
        return
      }
      if (data.data.sessionUrl) {
        window.location.href = data.data.sessionUrl
      }
    } catch {
      setError('Failed to start checkout. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {/* Hero */}
      <section className="relative pt-20 pb-16 sm:pt-32 sm:pb-24 bg-[#1a0a0e] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(139,26,26,0.3)_0%,_transparent_60%)]" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-12 bg-[#D4AF37]/40" />
            <span className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase font-medium">Support</span>
            <div className="h-px w-12 bg-[#D4AF37]/40" />
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">Support Our Ministry</h1>
          <p className="text-white/50 text-lg font-light max-w-xl mx-auto">Your generous contribution helps us continue our mission of worship and service.</p>
        </div>
      </section>

      {/* Form */}
      <section className="bg-[#faf8f5] py-24 sm:py-32">
        <div className="max-w-lg mx-auto px-4 sm:px-6 lg:px-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Amount Selection */}
            <div>
              <label className="block text-[#1a0a0e] text-xs tracking-[0.2em] uppercase font-medium mb-4">Select Amount</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {PRESET_AMOUNTS.map((a) => (
                  <button
                    key={a}
                    type="button"
                    onClick={() => { setAmount(a); setCustomAmount('') }}
                    className={`py-4 text-sm font-semibold transition-all duration-200 ${
                      amount === a && !customAmount
                        ? 'bg-[#1a0a0e] text-[#D4AF37] shadow-lg'
                        : 'bg-white text-[#4a3f3b] border border-stone-200 hover:border-[#D4AF37]/30'
                    }`}
                  >
                    ${(a / 100).toFixed(0)}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <Input
                label="Custom Amount ($)"
                type="number"
                step="0.01"
                min="1"
                max="50000"
                placeholder="Enter custom amount"
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
              />
            </div>

            <div className="h-px bg-stone-200" />

            <Input
              label="Name (optional)"
              value={donorName}
              onChange={(e) => setDonorName(e.target.value)}
              placeholder="Your name"
            />

            <Input
              label="Email (optional)"
              type="email"
              value={donorEmail}
              onChange={(e) => setDonorEmail(e.target.value)}
              placeholder="your@email.com"
            />

            <Textarea
              label="Message (optional)"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Leave a message with your donation"
              rows={3}
              maxLength={500}
            />

            {error && <p className="text-red-600 text-sm">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 text-sm font-medium tracking-[0.2em] uppercase text-[#0d0507] bg-[#D4AF37] hover:bg-[#E8C84A] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Processing...' : `Donate $${customAmount ? parseFloat(customAmount || '0').toFixed(2) : (amount / 100).toFixed(2)}`}
            </button>

            <p className="text-xs text-[#9a8e8a] text-center">
              You will be redirected to Stripe for secure payment processing.
            </p>
          </form>
        </div>
      </section>
    </>
  )
}
