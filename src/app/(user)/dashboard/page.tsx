'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

interface Vehicle {
  id: string
  vrm: string
  isPrimary?: boolean
}

interface Permit {
  id: string
  type: string
  status: string
  startDate: string
  endDate: string
  vehicle?: { vrm: string }
}

function SkeletonCard() {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <div className="skeleton h-4 w-24 mb-3" />
      <div className="skeleton h-8 w-16 mb-2" />
      <div className="skeleton h-3 w-32" />
    </div>
  )
}

export default function DashboardPage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [permits, setPermits] = useState<Permit[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      fetch('/api/vehicles').then(r => r.ok ? r.json() : []).catch(() => []),
      fetch('/api/permits').then(r => r.ok ? r.json() : []).catch(() => []),
    ]).then(([v, p]) => {
      setVehicles(Array.isArray(v) ? v : [])
      setPermits(Array.isArray(p) ? p : [])
      setLoading(false)
    })
  }, [])

  const activePermits = permits.filter(p => p.status === 'active')

  return (
    <div className="space-y-6">
      <div className="animate-fade-in-up">
        <h1 className="font-display text-2xl font-bold text-brand-dark">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">Welcome to Kyle Rise Car Park</p>
      </div>

      {/* Stats */}
      {loading ? (
        <div className="grid gap-4 sm:grid-cols-3">
          <SkeletonCard /><SkeletonCard /><SkeletonCard />
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { label: 'Active Permits', value: activePermits.length, color: 'text-accent', bg: 'bg-accent/10', icon: '🎫' },
            { label: 'Vehicles', value: vehicles.length, color: 'text-blue-600', bg: 'bg-blue-50', icon: '🚗' },
            { label: 'Total Permits', value: permits.length, color: 'text-purple-600', bg: 'bg-purple-50', icon: '📊' },
          ].map((c, i) => (
            <div key={c.label} className={`animate-fade-in-up stagger-${i + 1} rounded-2xl bg-white p-5 shadow-sm card-hover`}>
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-500">{c.label}</p>
                <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${c.bg} text-lg`}>{c.icon}</span>
              </div>
              <p className={`mt-2 text-3xl font-display font-bold ${c.color}`}>{c.value}</p>
            </div>
          ))}
        </div>
      )}

      {/* Active permit or CTA */}
      <div className="animate-fade-in-up stagger-2">
        {!loading && activePermits.length > 0 ? (
          <div className="rounded-2xl bg-gradient-to-br from-accent to-teal-600 p-6 text-white shadow-lg shadow-accent/20">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-white/80">Active Permit</p>
                <p className="mt-1 font-display text-xl font-bold">{activePermits[0].type}</p>
                {activePermits[0].vehicle && (
                  <span className="mt-2 inline-block rounded-md bg-white/20 px-3 py-1 text-sm font-semibold tracking-wider">
                    {activePermits[0].vehicle.vrm}
                  </span>
                )}
              </div>
              <div className="text-right">
                <p className="text-sm text-white/70">Expires</p>
                <p className="font-display font-semibold">{new Date(activePermits[0].endDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</p>
              </div>
            </div>
            <div className="mt-4">
              <div className="h-1.5 overflow-hidden rounded-full bg-white/20">
                <div className="h-full rounded-full bg-white/60" style={{ width: '65%' }} />
              </div>
            </div>
          </div>
        ) : !loading ? (
          <div className="rounded-2xl border-2 border-dashed border-gray-200 bg-white p-8 text-center">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10">
              <svg className="h-7 w-7 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 6v.75m0 3v.75m0 3v.75m0 3V18m-9-5.25h5.25M7.5 15h3M3.375 5.25c-.621 0-1.125.504-1.125 1.125v3.026a2.999 2.999 0 010 5.198v3.026c0 .621.504 1.125 1.125 1.125h17.25c.621 0 1.125-.504 1.125-1.125v-3.026a2.999 2.999 0 010-5.198V6.375c0-.621-.504-1.125-1.125-1.125H3.375z" />
              </svg>
            </div>
            <h3 className="font-display text-lg font-semibold text-brand-dark">No active permit</h3>
            <p className="mt-1 text-sm text-gray-500">Purchase a parking permit to get started</p>
            <Link href="/buy" className="mt-4 inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 font-display font-semibold text-white transition hover:bg-accent-dark active:scale-[0.98]">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
              Buy Permit
            </Link>
          </div>
        ) : null}
      </div>

      {/* Vehicles */}
      <div className="animate-fade-in-up stagger-3">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-brand-dark">My Vehicles</h2>
          <Link href="/vehicles" className="text-sm font-medium text-accent hover:text-accent-dark transition">
            Manage →
          </Link>
        </div>
        {loading ? (
          <div className="flex gap-3">
            <div className="skeleton h-12 w-32" />
            <div className="skeleton h-12 w-32" />
          </div>
        ) : vehicles.length > 0 ? (
          <div className="flex flex-wrap gap-3">
            {vehicles.map(v => (
              <div key={v.id} className="plate-badge">
                {v.vrm}
              </div>
            ))}
          </div>
        ) : (
          <Link href="/vehicles" className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 transition hover:border-accent/30 hover:shadow-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100">
              <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-700">Add your first vehicle</p>
              <p className="text-xs text-gray-400">Register a vehicle to buy permits</p>
            </div>
          </Link>
        )}
      </div>

      {/* Quick actions */}
      <div className="animate-fade-in-up stagger-4">
        <h2 className="mb-3 font-display text-lg font-semibold text-brand-dark">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-3">
          <Link href="/buy" className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm transition card-hover">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10">
              <svg className="h-5 w-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" /></svg>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-700">Buy Permit</p>
              <p className="text-xs text-gray-400">From £3/day</p>
            </div>
          </Link>
          <Link href="/vehicles" className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm transition card-hover">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50">
              <svg className="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-700">Add Vehicle</p>
              <p className="text-xs text-gray-400">Register a VRM</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  )
}
