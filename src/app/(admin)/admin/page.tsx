'use client'

import { useEffect, useState } from 'react'

function formatDate(d: string) {
  return new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

const statusColors: Record<string, string> = {
  ACTIVE: 'bg-green-100 text-green-700',
  EXPIRED: 'bg-gray-100 text-gray-600',
  CANCELLED: 'bg-red-100 text-red-700',
  PENDING: 'bg-amber-100 text-amber-700',
}

export default function AdminPage() {
  const [stats, setStats] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/admin/stats')
      .then(r => r.json())
      .then(d => { setStats(d); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  const cards = stats ? [
    { label: 'Total Users', value: stats.totalUsers, icon: '👥', bg: 'bg-blue-50', color: 'text-blue-600' },
    { label: 'Active Permits', value: stats.activePermits, icon: '🎫', bg: 'bg-green-50', color: 'text-green-600' },
    { label: 'Expiring (7d)', value: stats.expiringPermits, icon: '⚠️', bg: 'bg-amber-50', color: 'text-amber-600' },
    { label: 'Total Revenue', value: `£${stats.totalRevenue}`, icon: '💷', bg: 'bg-purple-50', color: 'text-purple-600' },
  ] : []

  return (
    <div className="space-y-6">
      <div className="animate-fade-in-up">
        <h1 className="font-display text-2xl font-bold text-brand-dark">Admin Overview</h1>
        <p className="mt-1 text-sm text-gray-500">Kyle Rise Car Park management dashboard</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {loading ? Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-2xl bg-white p-5 shadow-sm">
            <div className="skeleton h-4 w-24 mb-3" />
            <div className="skeleton h-8 w-16" />
          </div>
        )) : cards.map((c, i) => (
          <div key={c.label} className={`animate-fade-in-up rounded-2xl bg-white p-5 shadow-sm card-hover`}>
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500">{c.label}</p>
              <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${c.bg} text-lg`}>{c.icon}</span>
            </div>
            <p className={`mt-2 font-display text-3xl font-bold ${c.color}`}>{c.value}</p>
          </div>
        ))}
      </div>

      {stats?.newUsersThisMonth !== undefined && (
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">New users this month: <span className="font-semibold text-brand-dark">{stats.newUsersThisMonth}</span></p>
        </div>
      )}

      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="mb-4 font-display text-lg font-semibold text-brand-dark">Recent Tickets</h2>
        {loading ? (
          <div className="space-y-3">{Array.from({ length: 3 }).map((_, i) => <div key={i} className="skeleton h-10 w-full" />)}</div>
        ) : stats?.recentTickets?.length ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="border-b text-left text-gray-400">
                <th className="pb-2 font-medium">User</th>
                <th className="pb-2 font-medium">VRM</th>
                <th className="pb-2 font-medium">Type</th>
                <th className="pb-2 font-medium">Amount</th>
                <th className="pb-2 font-medium">Status</th>
                <th className="pb-2 font-medium">Date</th>
              </tr></thead>
              <tbody>
                {stats.recentTickets.map((t: any) => (
                  <tr key={t.id} className="border-b border-gray-50">
                    <td className="py-2">{t.user?.name || t.user?.email}</td>
                    <td className="py-2 font-mono text-xs">{t.vehicle?.vrm || t.vehicleVrm}</td>
                    <td className="py-2">{t.type}</td>
                    <td className="py-2">£{(t.amountPaid / 100).toFixed(2)}</td>
                    <td className="py-2"><span className={`rounded-full px-2 py-0.5 text-xs font-medium ${statusColors[t.status] || ''}`}>{t.status}</span></td>
                    <td className="py-2 text-gray-400">{formatDate(t.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-center text-sm text-gray-400 py-8">No tickets yet</p>
        )}
      </div>
    </div>
  )
}
