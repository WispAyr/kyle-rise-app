'use client'

import Link from 'next/link'
import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    const res = await signIn('credentials', { email, password, redirect: false })
    if (res?.error) {
      setError('Invalid email or password')
      setLoading(false)
    } else {
      router.push('/dashboard')
    }
  }

  return (
    <>
      <h1 className="mb-6 text-center text-2xl font-bold text-brand-dark">Sign In</h1>
      {error && <p className="mb-4 rounded bg-red-50 p-2 text-center text-sm text-red-600">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="email" placeholder="Email" required value={email} onChange={e => setEmail(e.target.value)}
          className="w-full rounded-lg border p-3 focus:border-accent focus:outline-none" />
        <input type="password" placeholder="Password" required value={password} onChange={e => setPassword(e.target.value)}
          className="w-full rounded-lg border p-3 focus:border-accent focus:outline-none" />
        <button type="submit" disabled={loading}
          className="w-full rounded-lg bg-accent py-3 font-semibold text-white transition hover:bg-accent-dark disabled:opacity-50">
          {loading ? 'Signing in…' : 'Sign In'}
        </button>
      </form>
      <div className="mt-4 text-center text-sm text-gray-500">
        <Link href="/forgot-password" className="text-accent hover:underline">Forgot password?</Link>
        {' · '}
        <Link href="/register" className="text-accent hover:underline">Create account</Link>
      </div>
    </>
  )
}
