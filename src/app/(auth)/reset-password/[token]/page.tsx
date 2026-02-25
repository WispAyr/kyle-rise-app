'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'

export default function ResetPasswordPage() {
  const { token } = useParams<{ token: string }>()
  const router = useRouter()
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    const res = await fetch('/api/reset-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token, password }),
    })
    if (!res.ok) {
      setError('Invalid or expired reset link')
      setLoading(false)
    } else {
      router.push('/login?reset=1')
    }
  }

  return (
    <>
      <h1 className="mb-6 text-center text-2xl font-bold text-brand-dark">New Password</h1>
      {error && <p className="mb-4 rounded bg-red-50 p-2 text-center text-sm text-red-600">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="password" placeholder="New password" required minLength={8} value={password} onChange={e => setPassword(e.target.value)}
          className="w-full rounded-lg border p-3 focus:border-accent focus:outline-none" />
        <button type="submit" disabled={loading}
          className="w-full rounded-lg bg-accent py-3 font-semibold text-white transition hover:bg-accent-dark disabled:opacity-50">
          {loading ? 'Saving…' : 'Set Password'}
        </button>
      </form>
    </>
  )
}
