'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    await fetch('/api/forgot-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    })
    setSent(true)
    setLoading(false)
  }

  if (sent) {
    return (
      <>
        <h1 className="mb-4 text-center text-2xl font-bold text-brand-dark">Check Your Email</h1>
        <p className="text-center text-gray-600">If an account exists, we&apos;ve sent a reset link.</p>
        <p className="mt-4 text-center"><Link href="/login" className="text-accent hover:underline">Back to sign in</Link></p>
      </>
    )
  }

  return (
    <>
      <h1 className="mb-6 text-center text-2xl font-bold text-brand-dark">Reset Password</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="email" placeholder="Email" required value={email} onChange={e => setEmail(e.target.value)}
          className="w-full rounded-lg border p-3 focus:border-accent focus:outline-none" />
        <button type="submit" disabled={loading}
          className="w-full rounded-lg bg-accent py-3 font-semibold text-white transition hover:bg-accent-dark disabled:opacity-50">
          {loading ? 'Sending…' : 'Send Reset Link'}
        </button>
      </form>
      <p className="mt-4 text-center text-sm text-gray-500">
        <Link href="/login" className="text-accent hover:underline">Back to sign in</Link>
      </p>
    </>
  )
}
