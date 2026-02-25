'use client'

import { useState, useEffect } from 'react'
import { signOut } from 'next-auth/react'

interface Profile {
  name: string
  email: string
  phone: string
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<Profile>({ name: '', email: '', phone: '' })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [passwordForm, setPasswordForm] = useState({ current: '', new: '', confirm: '' })
  const [passwordSaving, setPasswordSaving] = useState(false)
  const [passwordError, setPasswordError] = useState('')
  const [passwordSaved, setPasswordSaved] = useState(false)

  useEffect(() => {
    fetch('/api/profile')
      .then(r => r.ok ? r.json() : { name: '', email: '', phone: '' })
      .then(d => { setProfile(d); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  async function saveProfile(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    await fetch('/api/profile', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(profile),
    })
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  async function changePassword(e: React.FormEvent) {
    e.preventDefault()
    setPasswordError('')
    if (passwordForm.new !== passwordForm.confirm) {
      setPasswordError('Passwords do not match')
      return
    }
    setPasswordSaving(true)
    const res = await fetch('/api/change-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ currentPassword: passwordForm.current, newPassword: passwordForm.new }),
    })
    if (!res.ok) {
      const data = await res.json().catch(() => ({}))
      setPasswordError(data.error || 'Failed to change password')
    } else {
      setPasswordSaved(true)
      setPasswordForm({ current: '', new: '', confirm: '' })
      setTimeout(() => setPasswordSaved(false), 3000)
    }
    setPasswordSaving(false)
  }

  return (
    <div className="space-y-6">
      <div className="animate-fade-in-up">
        <h1 className="font-display text-2xl font-bold text-brand-dark">Profile</h1>
        <p className="mt-1 text-sm text-gray-500">Manage your account settings</p>
      </div>

      {/* Profile info */}
      <div className="animate-fade-in-up stagger-1 rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="mb-4 font-display text-lg font-semibold text-brand-dark">Personal Information</h2>
        {loading ? (
          <div className="space-y-4">
            <div className="skeleton h-12 w-full" />
            <div className="skeleton h-12 w-full" />
            <div className="skeleton h-12 w-full" />
          </div>
        ) : (
          <form onSubmit={saveProfile} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">Full name</label>
              <input
                type="text"
                value={profile.name}
                onChange={e => setProfile({ ...profile, name: e.target.value })}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 transition hover:border-gray-300"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                value={profile.email}
                onChange={e => setProfile({ ...profile, email: e.target.value })}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 transition hover:border-gray-300"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">Phone <span className="text-gray-400">(optional)</span></label>
              <input
                type="tel"
                value={profile.phone}
                onChange={e => setProfile({ ...profile, phone: e.target.value })}
                placeholder="07xxx xxxxxx"
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 transition placeholder:text-gray-400 hover:border-gray-300"
              />
            </div>
            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-accent px-6 py-3 font-display font-semibold text-white transition hover:bg-accent-dark disabled:opacity-50 active:scale-[0.98]"
            >
              {saving ? 'Saving…' : saved ? '✓ Saved!' : 'Save Changes'}
            </button>
          </form>
        )}
      </div>

      {/* Change password */}
      <div className="animate-fade-in-up stagger-2 rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="mb-4 font-display text-lg font-semibold text-brand-dark">Change Password</h2>
        {passwordError && (
          <div className="mb-3 rounded-xl bg-red-50 border border-red-200 p-3 text-sm text-red-600 animate-fade-in">{passwordError}</div>
        )}
        {passwordSaved && (
          <div className="mb-3 rounded-xl bg-green-50 border border-green-200 p-3 text-sm text-green-700 animate-fade-in">✓ Password changed successfully</div>
        )}
        <form onSubmit={changePassword} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">Current password</label>
            <input
              type="password"
              value={passwordForm.current}
              onChange={e => setPasswordForm({ ...passwordForm, current: e.target.value })}
              required
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 transition hover:border-gray-300"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">New password</label>
            <input
              type="password"
              value={passwordForm.new}
              onChange={e => setPasswordForm({ ...passwordForm, new: e.target.value })}
              required
              minLength={8}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 transition hover:border-gray-300"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">Confirm new password</label>
            <input
              type="password"
              value={passwordForm.confirm}
              onChange={e => setPasswordForm({ ...passwordForm, confirm: e.target.value })}
              required
              minLength={8}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 transition hover:border-gray-300"
            />
          </div>
          <button
            type="submit"
            disabled={passwordSaving}
            className="rounded-xl bg-brand-dark px-6 py-3 font-display font-semibold text-white transition hover:bg-brand disabled:opacity-50 active:scale-[0.98]"
          >
            {passwordSaving ? 'Changing…' : 'Change Password'}
          </button>
        </form>
      </div>

      {/* Danger zone */}
      <div className="animate-fade-in-up stagger-3 rounded-2xl border border-red-100 bg-red-50/50 p-6">
        <h2 className="mb-2 font-display text-lg font-semibold text-red-700">Sign Out</h2>
        <p className="mb-4 text-sm text-red-600/80">You&apos;ll need to sign in again to access your account.</p>
        <button
          onClick={() => signOut({ callbackUrl: '/' })}
          className="rounded-xl border border-red-200 bg-white px-6 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
        >
          Sign Out
        </button>
      </div>
    </div>
  )
}
