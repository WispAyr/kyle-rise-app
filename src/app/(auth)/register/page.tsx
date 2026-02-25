'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function RegisterPage() {
  const router = useRouter()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    const res = await fetch('/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
    if (!res.ok) {
      const data = await res.json().catch(() => ({}))
      setError(data.error || 'Registration failed')
      setLoading(false)
    } else {
      router.push('/login?registered=1')
    }
  }

  return (
    <>
      <h1 className="mb-6 text-center text-2xl font-bold text-brand-dark">Create Account</h1>
      {error && <p className="mb-4 rounded bg-red-50 p-2 text-center text-sm text-red-600">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" placeholder="Full name" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
          className="w-full rounded-lg border p-3 focus:border-accent focus:outline-none" />
        <input type="email" placeholder="Email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
          className="w-full rounded-lg border p-3 focus:border-accent focus:outline-none" />
        <input type="password" placeholder="Password" required minLength={8} value={form.password} onChange={e => setForm({ ...form, password: e.target.value })}
          className="w-full rounded-lg border p-3 focus:border-accent focus:outline-none" />
        <button type="submit" disabled={loading}
          className="w-full rounded-lg bg-accent py-3 font-semibold text-white transition hover:bg-accent-dark disabled:opacity-50">
          {loading ? 'Creating…' : 'Create Account'}
        </button>
      </form>
      <p className="mt-4 text-center text-sm text-gray-500">
        Already have an account? <Link href="/login" className="text-accent hover:underline">Sign in</Link>
      </p>
    </>
  )
}
