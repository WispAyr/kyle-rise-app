'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

interface Vehicle {
  id: string
  vrm: string
}

const permits = [
  { id: 'daily', name: 'Daily', price: '£3', period: '/day', desc: 'Perfect for a quick visit', features: ['Valid for 24 hours', 'Single vehicle', 'Instant activation'], popular: false },
  { id: 'weekly5', name: 'Weekly (Mon–Fri)', price: '£12', period: '/week', desc: 'Weekday parking sorted', features: ['Monday to Friday', 'Single vehicle', 'Auto-renew available'], popular: false },
  { id: 'weekly7', name: 'Weekly (7 days)', price: '£15', period: '/week', desc: 'Full week coverage', features: ['All 7 days', 'Single vehicle', 'Auto-renew available'], popular: true },
  { id: 'monthly', name: 'Monthly', price: '£45', period: '/month', desc: 'Best value for regulars', features: ['Full 30 days', 'Single vehicle', 'Auto-renew available', 'Save 25% vs weekly'], popular: false },
  { id: 'annual', name: 'Annual', price: '£450', period: '/year', desc: 'Ultimate convenience', features: ['Full year', 'Single vehicle', 'Priority support', 'Save 17% vs monthly'], popular: false },
]

export default function BuyPage() {
  const router = useRouter()
  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [selectedPermit, setSelectedPermit] = useState<string | null>(null)
  const [selectedVehicle, setSelectedVehicle] = useState('')
  const [retailerCode, setRetailerCode] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/vehicles')
      .then(r => r.ok ? r.json() : [])
      .then(d => { setVehicles(Array.isArray(d) ? d : []); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  function handleBuy() {
    if (!selectedPermit || !selectedVehicle) return
    const params = new URLSearchParams({
      permit: selectedPermit,
      vehicle: selectedVehicle,
      ...(retailerCode && { code: retailerCode }),
    })
    router.push(`/buy/checkout?${params}`)
  }

  return (
    <div className="space-y-8">
      <div className="animate-fade-in-up">
        <h1 className="font-display text-2xl font-bold text-brand-dark">Buy a Permit</h1>
        <p className="mt-1 text-sm text-gray-500">Choose the permit that suits your needs</p>
      </div>

      {/* Permit cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {permits.map((p, i) => (
          <button
            key={p.id}
            onClick={() => setSelectedPermit(p.id)}
            className={`animate-fade-in-up stagger-${Math.min(i + 1, 5)} relative text-left rounded-2xl p-6 transition card-hover ${
              selectedPermit === p.id
                ? 'bg-accent/5 border-2 border-accent shadow-lg shadow-accent/10'
                : 'bg-white border-2 border-transparent shadow-sm hover:border-gray-200'
            }`}
          >
            {p.popular && (
              <span className="absolute -top-3 right-4 rounded-full bg-accent px-3 py-1 text-xs font-bold text-white shadow-sm">
                Popular
              </span>
            )}
            <div className="mb-4">
              <h3 className="font-display text-lg font-bold text-brand-dark">{p.name}</h3>
              <p className="text-sm text-gray-500">{p.desc}</p>
            </div>
            <div className="mb-4">
              <span className="font-display text-3xl font-extrabold text-brand-dark">{p.price}</span>
              <span className="text-sm text-gray-500">{p.period}</span>
            </div>
            <ul className="space-y-2">
              {p.features.map(f => (
                <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                  <svg className="h-4 w-4 flex-shrink-0 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  {f}
                </li>
              ))}
            </ul>
            {selectedPermit === p.id && (
              <div className="absolute top-4 left-4">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-accent">
                  <svg className="h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Vehicle selection & checkout */}
      {selectedPermit && (
        <div className="animate-fade-in-up space-y-4 rounded-2xl bg-white p-6 shadow-sm">
          <h3 className="font-display text-lg font-semibold text-brand-dark">Complete your order</h3>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">Select Vehicle</label>
            {loading ? (
              <div className="skeleton h-12 w-full" />
            ) : vehicles.length > 0 ? (
              <select
                value={selectedVehicle}
                onChange={e => setSelectedVehicle(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 font-display font-semibold text-gray-900 transition hover:border-gray-300"
              >
                <option value="">Choose a vehicle…</option>
                {vehicles.map(v => (
                  <option key={v.id} value={v.id}>{v.vrm}</option>
                ))}
              </select>
            ) : (
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-700">
                You need to <a href="/vehicles" className="font-semibold underline">add a vehicle</a> before buying a permit.
              </div>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">Retailer Code <span className="text-gray-400">(optional)</span></label>
            <input
              type="text"
              placeholder="Enter code for a discount"
              value={retailerCode}
              onChange={e => setRetailerCode(e.target.value.toUpperCase())}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 transition placeholder:text-gray-400 hover:border-gray-300"
            />
          </div>

          <button
            onClick={handleBuy}
            disabled={!selectedVehicle}
            className="w-full rounded-xl bg-accent py-4 font-display text-lg font-bold text-white transition hover:bg-accent-dark disabled:opacity-40 active:scale-[0.98]"
          >
            Continue to Checkout →
          </button>
        </div>
      )}
    </div>
  )
}
