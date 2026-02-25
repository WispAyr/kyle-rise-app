'use client'

import { useEffect, useState } from 'react'

export default function AdminAnalyticsPage() {
  const [tickets, setTickets] = useState<any[]>([])
  const [retailers, setRetailers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      fetch('/api/admin/tickets').then(r => r.json()),
      fetch('/api/admin/retailers').then(r => r.json()),
    ]).then(([t, r]) => {
      setTickets(t)
      setRetailers(r)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  // Permits by type
  const byType: Record<string, { count: number; revenue: number }> = {}
  tickets.forEach((t: any) => {
    if (!byType[t.type]) byType[t.type] = { count: 0, revenue: 0 }
    byType[t.type].count++
    byType[t.type].revenue += t.amountPaid
  })

  // Revenue by month
  const byMonth: Record<string, number> = {}
  tickets.forEach((t: any) => {
    const d = new Date(t.createdAt)
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
    byMonth[key] = (byMonth[key] || 0) + t.amountPaid
  })
  const monthKeys = Object.keys(byMonth).sort()

  // Top retailers
  const topRetailers = [...retailers].sort((a, b) => (b.usageCount || 0) - (a.usageCount || 0)).slice(0, 5)

  if (loading) return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold text-brand-dark">Analytics</h1>
      <div className="space-y-4">{Array.from({ length: 3 }).map((_, i) => <div key={i} className="skeleton h-32 w-full rounded-2xl" />)}</div>
    </div>
  )

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold text-brand-dark">Analytics</h1>

      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="mb-4 font-display text-lg font-semibold text-brand-dark">Permits Sold by Type</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(byType).map(([type, data]) => (
            <div key={type} className="rounded-xl bg-gray-50 p-4">
              <p className="text-sm font-medium text-gray-500">{type}</p>
              <p className="font-display text-2xl font-bold text-brand-dark">{data.count}</p>
              <p className="text-xs text-gray-400">£{(data.revenue / 100).toFixed(2)} revenue</p>
            </div>
          ))}
          {Object.keys(byType).length === 0 && <p className="text-sm text-gray-400">No data yet</p>}
        </div>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="mb-4 font-display text-lg font-semibold text-brand-dark">Revenue by Month</h2>
        {monthKeys.length === 0 ? <p className="text-sm text-gray-400">No data yet</p> : (
          <div className="space-y-2">
            {monthKeys.map(m => {
              const maxRev = Math.max(...Object.values(byMonth))
              const pct = maxRev > 0 ? (byMonth[m] / maxRev) * 100 : 0
              return (
                <div key={m} className="flex items-center gap-3">
                  <span className="w-20 text-sm text-gray-500 font-mono">{m}</span>
                  <div className="flex-1 h-6 bg-gray-100 rounded-lg overflow-hidden">
                    <div className="h-full bg-brand-dark/80 rounded-lg transition-all" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="w-24 text-right text-sm font-medium">£{(byMonth[m] / 100).toFixed(2)}</span>
                </div>
              )
            })}
          </div>
        )}
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="mb-4 font-display text-lg font-semibold text-brand-dark">Top Retailers</h2>
        {topRetailers.length === 0 ? <p className="text-sm text-gray-400">No retailers yet</p> : (
          <div className="space-y-2">
            {topRetailers.map((r, i) => (
              <div key={r.id} className="flex items-center justify-between rounded-xl bg-gray-50 px-4 py-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-dark text-xs font-bold text-white">{i + 1}</span>
                  <div>
                    <p className="text-sm font-medium">{r.name}</p>
                    <p className="text-xs text-gray-400 font-mono">{r.code}</p>
                  </div>
                </div>
                <span className="text-sm font-semibold text-brand-dark">{r.usageCount || 0} uses</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
