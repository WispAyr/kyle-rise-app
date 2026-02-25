'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface Permit {
  id: string
  type: string
  status: string
  startDate: string
  endDate: string
  vehicle?: { vrm: string }
  createdAt: string
}

const statusConfig: Record<string, { label: string; class: string; dot: string }> = {
  active: { label: 'Active', class: 'badge-active', dot: 'bg-green-500' },
  expired: { label: 'Expired', class: 'badge-expired', dot: 'bg-gray-400' },
  pending: { label: 'Pending', class: 'badge-pending', dot: 'bg-yellow-500' },
  cancelled: { label: 'Cancelled', class: 'badge-expired', dot: 'bg-gray-400' },
}

export default function TicketsPage() {
  const [permits, setPermits] = useState<Permit[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'active' | 'expired'>('all')

  useEffect(() => {
    fetch('/api/permits')
      .then(r => r.ok ? r.json() : [])
      .then(d => { setPermits(Array.isArray(d) ? d : []); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  const filtered = filter === 'all' ? permits : permits.filter(p => p.status === filter)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between animate-fade-in-up">
        <div>
          <h1 className="font-display text-2xl font-bold text-brand-dark">My Permits</h1>
          <p className="mt-1 text-sm text-gray-500">View and manage your parking permits</p>
        </div>
        <Link href="/buy" className="flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 font-display text-sm font-semibold text-white transition hover:bg-accent-dark active:scale-[0.98]">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
          Buy New
        </Link>
      </div>

      {/* Filters */}
      <div className="animate-fade-in-up stagger-1 flex gap-2">
        {(['all', 'active', 'expired'] as const).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              filter === f
                ? 'bg-accent text-white'
                : 'bg-white text-gray-500 hover:bg-gray-50 shadow-sm'
            }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Permit cards */}
      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map(i => (
            <div key={i} className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex gap-4">
                <div className="skeleton h-16 w-16 rounded-xl" />
                <div className="flex-1 space-y-2">
                  <div className="skeleton h-5 w-40" />
                  <div className="skeleton h-4 w-24" />
                  <div className="skeleton h-3 w-32" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="animate-fade-in-up rounded-2xl border-2 border-dashed border-gray-200 bg-white p-12 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-100">
            <svg className="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 6v.75m0 3v.75m0 3v.75m0 3V18m-9-5.25h5.25M7.5 15h3M3.375 5.25c-.621 0-1.125.504-1.125 1.125v3.026a2.999 2.999 0 010 5.198v3.026c0 .621.504 1.125 1.125 1.125h17.25c.621 0 1.125-.504 1.125-1.125v-3.026a2.999 2.999 0 010-5.198V6.375c0-.621-.504-1.125-1.125-1.125H3.375z" />
            </svg>
          </div>
          <h3 className="font-display text-lg font-semibold text-gray-700">
            {filter === 'all' ? 'No permits yet' : `No ${filter} permits`}
          </h3>
          <p className="mt-1 text-sm text-gray-500">Purchase a permit to start parking at Kyle Rise</p>
          <Link href="/buy" className="mt-4 inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 font-display font-semibold text-white transition hover:bg-accent-dark">
            Buy a Permit
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((p, i) => {
            const status = statusConfig[p.status] || statusConfig.pending
            return (
              <Link
                key={p.id}
                href={`/tickets/${p.id}`}
                className={`animate-fade-in-up stagger-${Math.min(i + 1, 5)} block rounded-2xl bg-white p-5 shadow-sm transition card-hover`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${p.status === 'active' ? 'bg-accent/10' : 'bg-gray-100'}`}>
                      <svg className={`h-6 w-6 ${p.status === 'active' ? 'text-accent' : 'text-gray-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 6v.75m0 3v.75m0 3v.75m0 3V18m-9-5.25h5.25M7.5 15h3M3.375 5.25c-.621 0-1.125.504-1.125 1.125v3.026a2.999 2.999 0 010 5.198v3.026c0 .621.504 1.125 1.125 1.125h17.25c.621 0 1.125-.504 1.125-1.125v-3.026a2.999 2.999 0 010-5.198V6.375c0-.621-.504-1.125-1.125-1.125H3.375z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-brand-dark">{p.type}</h3>
                      {p.vehicle && <span className="plate-badge mt-1 !text-xs !py-0.5 !px-2">{p.vehicle.vrm}</span>}
                      <p className="mt-1 text-xs text-gray-400">
                        {new Date(p.startDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })} — {new Date(p.endDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </p>
                    </div>
                  </div>
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${status.class}`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />
                    {status.label}
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}
