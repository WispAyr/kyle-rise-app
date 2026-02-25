'use client'

import { useEffect, useState } from 'react'

export default function AdminPage() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800)
    return () => clearTimeout(t)
  }, [])

  const stats = [
    { label: 'Total Users', value: '—', icon: '👥', bg: 'bg-blue-50', color: 'text-blue-600' },
    { label: 'Active Permits', value: '—', icon: '🎫', bg: 'bg-green-50', color: 'text-green-600' },
    { label: 'Open Tickets', value: '—', icon: '⚠️', bg: 'bg-amber-50', color: 'text-amber-600' },
    { label: 'Revenue (MTD)', value: '—', icon: '💷', bg: 'bg-purple-50', color: 'text-purple-600' },
  ]

  return (
    <div className="space-y-6">
      <div className="animate-fade-in-up">
        <h1 className="font-display text-2xl font-bold text-brand-dark">Admin Overview</h1>
        <p className="mt-1 text-sm text-gray-500">Kyle Rise Car Park management dashboard</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((c, i) => (
          <div key={c.label} className={`animate-fade-in-up stagger-${i + 1} rounded-2xl bg-white p-5 shadow-sm card-hover`}>
            {loading ? (
              <>
                <div className="skeleton h-4 w-24 mb-3" />
                <div className="skeleton h-8 w-16" />
              </>
            ) : (
              <>
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-gray-500">{c.label}</p>
                  <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${c.bg} text-lg`}>{c.icon}</span>
                </div>
                <p className={`mt-2 font-display text-3xl font-bold ${c.color}`}>{c.value}</p>
              </>
            )}
          </div>
        ))}
      </div>

      <div className="animate-fade-in-up stagger-3 rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="mb-4 font-display text-lg font-semibold text-brand-dark">Recent Activity</h2>
        <div className="flex items-center justify-center py-8 text-gray-400">
          <p className="text-sm">Activity feed will appear here when connected to the API.</p>
        </div>
      </div>
    </div>
  )
}
