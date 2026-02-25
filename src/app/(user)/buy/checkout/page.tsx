'use client'

import { useSearchParams } from 'next/navigation'
import { Suspense, useState } from 'react'
import Link from 'next/link'

export default function CheckoutPage() {
  return <Suspense><CheckoutForm /></Suspense>
}

const permitNames: Record<string, { name: string; price: string }> = {
  daily: { name: 'Daily Permit', price: '£3.00' },
  weekly5: { name: 'Weekly (Mon–Fri)', price: '£12.00' },
  weekly7: { name: 'Weekly (7 days)', price: '£15.00' },
  monthly: { name: 'Monthly Permit', price: '£45.00' },
  annual: { name: 'Annual Permit', price: '£450.00' },
}

function CheckoutForm() {
  const searchParams = useSearchParams()
  const permitType = searchParams.get('permit') || ''
  const vehicleId = searchParams.get('vehicle') || ''
  const code = searchParams.get('code') || ''
  const permit = permitNames[permitType]
  const [loading, setLoading] = useState(false)

  async function handlePay() {
    setLoading(true)
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ permitType, vehicleId, retailerCode: code || undefined }),
      })
      const data = await res.json()
      if (data.url) {
        window.location.href = data.url
      } else {
        // Fallback for demo
        window.location.href = '/buy/success'
      }
    } catch {
      window.location.href = '/buy/success'
    }
  }

  if (!permit) {
    return (
      <div className="text-center py-12 animate-fade-in-up">
        <h1 className="font-display text-2xl font-bold text-brand-dark">Invalid Order</h1>
        <p className="mt-2 text-gray-500">Something went wrong. Please try again.</p>
        <Link href="/buy" className="mt-4 inline-block text-accent font-medium hover:text-accent-dark">← Back to permits</Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <div className="animate-fade-in-up">
        <Link href="/buy" className="mb-4 inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 transition">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>
          Back
        </Link>
        <h1 className="font-display text-2xl font-bold text-brand-dark">Checkout</h1>
        <p className="mt-1 text-sm text-gray-500">Review your order before payment</p>
      </div>

      <div className="animate-fade-in-up stagger-1 rounded-2xl bg-white p-6 shadow-sm space-y-4">
        <h2 className="font-display text-lg font-semibold text-brand-dark">Order Summary</h2>

        <div className="flex items-center justify-between border-b border-gray-100 pb-4">
          <div>
            <p className="font-medium text-gray-900">{permit.name}</p>
            <p className="text-sm text-gray-500">Kyle Rise Car Park</p>
          </div>
          <p className="font-display text-xl font-bold text-brand-dark">{permit.price}</p>
        </div>

        {code && (
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-accent/10 px-2 py-0.5 font-mono text-xs font-semibold text-accent">{code}</span>
              <span className="text-gray-500">Retailer code</span>
            </div>
            <span className="text-accent font-medium">Applied</span>
          </div>
        )}

        <div className="flex items-center justify-between border-t border-gray-100 pt-4">
          <p className="font-display font-semibold text-gray-900">Total</p>
          <p className="font-display text-2xl font-bold text-brand-dark">{permit.price}</p>
        </div>
      </div>

      <div className="animate-fade-in-up stagger-2 space-y-3">
        <button
          onClick={handlePay}
          disabled={loading}
          className="w-full rounded-xl bg-accent py-4 font-display text-lg font-bold text-white transition hover:bg-accent-dark disabled:opacity-50 active:scale-[0.98]"
        >
          {loading ? (
            <span className="inline-flex items-center gap-2">
              <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
              Processing…
            </span>
          ) : `Pay ${permit.price}`}
        </button>
        <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>
          Secure payment powered by Stripe
        </div>
      </div>
    </div>
  )
}
