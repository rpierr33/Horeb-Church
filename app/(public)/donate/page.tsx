// app/(public)/donate/page.tsx
'use client'

import React, { useState } from 'react'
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
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(212,175,55,0.05)_0%,_transparent_50%)]" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="section-label mb-6">
            <span>Support</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 animate-fade-in-up">Support Our Ministry</h1>
          <p className="text-white/50 text-lg font-light max-w-xl mx-auto animate-fade-in-up-delay-1">Your generous contribution helps us continue our mission of worship and service.</p>
        </div>
      </section>

      {/* Form */}
      <section className="bg-[#faf8f5] py-24 sm:py-32">
        <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
          <form onSubmit={handleSubmit} className="space-y-10">
            {/* Amount Selection */}
            <div>
              <label className="block text-[#1a0a0e] text-xs tracking-[0.2em] uppercase font-medium mb-5 font-[family-name:var(--font-inter)]">Select Amount</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {PRESET_AMOUNTS.map((a) => {
                  const isSelected = amount === a && !customAmount
                  return (
                    <button
                      key={a}
                      type="button"
                      onClick={() => { setAmount(a); setCustomAmount('') }}
                      className={`relative py-5 text-center transition-all duration-300 overflow-hidden ${
                        isSelected
                          ? 'bg-[#1a0a0e] text-[#D4AF37] shadow-xl shadow-black/10'
                          : 'bg-white text-[#4a3f3b] border border-stone-200 hover:border-[#D4AF37]/40 hover:shadow-md'
                      }`}
                    >
                      <span className="text-2xl font-bold">${(a / 100).toFixed(0)}</span>
                      {isSelected && (
                        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D4AF37]" />
                      )}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Custom Amount */}
            <div className="relative">
              <label className="block text-[#1a0a0e] text-xs tracking-[0.2em] uppercase font-medium mb-3 font-[family-name:var(--font-inter)]">Or Enter Custom Amount</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9a8e8a] text-lg font-medium">$</span>
                <input
                  type="number"
                  step="0.01"
                  min="1"
                  max="50000"
                  placeholder="0.00"
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  className="w-full pl-9 pr-4 py-4 text-lg font-medium text-[#1a0a0e] bg-white border border-stone-200 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] focus:outline-none transition-colors placeholder-stone-300"
                />
              </div>
            </div>

            {/* Display selected amount */}
            <div className="bg-white border border-stone-200 p-5 text-center">
              <p className="text-[#9a8e8a] text-xs tracking-[0.2em] uppercase font-medium mb-1 font-[family-name:var(--font-inter)]">Your Donation</p>
              <p className="text-3xl font-bold text-[#1a0a0e]">
                ${customAmount ? parseFloat(customAmount || '0').toFixed(2) : (amount / 100).toFixed(2)}
              </p>
            </div>

            <div className="h-px bg-gradient-to-r from-transparent via-stone-200 to-transparent" />

            {/* Donor Info */}
            <div className="space-y-5">
              <p className="text-[#1a0a0e] text-xs tracking-[0.2em] uppercase font-medium font-[family-name:var(--font-inter)]">Your Information (Optional)</p>
              <Input
                label="Name"
                value={donorName}
                onChange={(e) => setDonorName(e.target.value)}
                placeholder="Your name"
              />
              <Input
                label="Email"
                type="email"
                value={donorEmail}
                onChange={(e) => setDonorEmail(e.target.value)}
                placeholder="your@email.com"
              />
              <Textarea
                label="Message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Leave a message with your donation"
                rows={3}
                maxLength={500}
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 p-4 text-red-700 text-sm flex items-center gap-3">
                <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="group w-full py-4 text-sm font-medium tracking-[0.2em] uppercase text-[#0d0507] bg-[#D4AF37] hover:bg-[#E8C84A] transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-[0_0_40px_rgba(212,175,55,0.2)] font-[family-name:var(--font-inter)] flex items-center justify-center gap-3"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Processing...
                </>
              ) : (
                <>
                  <svg className="w-4 h-4 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  Donate ${customAmount ? parseFloat(customAmount || '0').toFixed(2) : (amount / 100).toFixed(2)}
                </>
              )}
            </button>

            {/* Trust indicators */}
            <div className="flex items-center justify-center gap-6 pt-2">
              <div className="flex items-center gap-2 text-[#9a8e8a]">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span className="text-[11px] font-[family-name:var(--font-inter)]">Secure</span>
              </div>
              <div className="flex items-center gap-2 text-[#9a8e8a]">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
                <span className="text-[11px] font-[family-name:var(--font-inter)]">Stripe</span>
              </div>
              <div className="flex items-center gap-2 text-[#9a8e8a]">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <span className="text-[11px] font-[family-name:var(--font-inter)]">Encrypted</span>
              </div>
            </div>
          </form>
        </div>
      </section>
    </>
  )
}
