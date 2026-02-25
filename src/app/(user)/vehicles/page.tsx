'use client'

import { useState, useEffect } from 'react'

interface Vehicle {
  id: string
  vrm: string
  make?: string
  model?: string
  isPrimary?: boolean
  createdAt: string
}

export default function VehiclesPage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [vrm, setVrm] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [deleteId, setDeleteId] = useState<string | null>(null)

  useEffect(() => {
    fetch('/api/vehicles')
      .then(r => r.ok ? r.json() : [])
      .then(d => { setVehicles(Array.isArray(d) ? d : []); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  async function addVehicle(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    setError('')
    const cleaned = vrm.toUpperCase().replace(/\s/g, '')
    if (!/^[A-Z]{2}\d{2}\s?[A-Z]{3}$/.test(cleaned) && !/^[A-Z]{1,3}\d{1,4}[A-Z]{0,3}$/.test(cleaned)) {
      setError('Please enter a valid UK registration')
      setSubmitting(false)
      return
    }
    try {
      const res = await fetch('/api/vehicles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ vrm: cleaned }),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        setError(data.error || 'Failed to add vehicle')
      } else {
        const vehicle = await res.json()
        setVehicles([...vehicles, vehicle])
        setVrm('')
        setShowForm(false)
      }
    } catch {
      setError('Something went wrong')
    }
    setSubmitting(false)
  }

  async function deleteVehicle(id: string) {
    await fetch(`/api/vehicles/${id}`, { method: 'DELETE' })
    setVehicles(vehicles.filter(v => v.id !== id))
    setDeleteId(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between animate-fade-in-up">
        <div>
          <h1 className="font-display text-2xl font-bold text-brand-dark">My Vehicles</h1>
          <p className="mt-1 text-sm text-gray-500">Manage your registered vehicles</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 font-display text-sm font-semibold text-white transition hover:bg-accent-dark active:scale-[0.98]"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
          Add Vehicle
        </button>
      </div>

      {/* Add vehicle form */}
      {showForm && (
        <div className="animate-fade-in-up rounded-2xl border border-accent/20 bg-accent/5 p-6">
          <h3 className="mb-4 font-display text-lg font-semibold text-brand-dark">Add a Vehicle</h3>
          {error && (
            <div className="mb-3 rounded-xl bg-red-50 border border-red-200 p-3 text-sm text-red-600 animate-fade-in">{error}</div>
          )}
          <form onSubmit={addVehicle} className="flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              placeholder="e.g. AB12 CDE"
              required
              value={vrm}
              onChange={e => setVrm(e.target.value.toUpperCase())}
              className="flex-1 rounded-xl border border-gray-200 bg-white px-4 py-3 font-display text-lg font-bold tracking-wider text-gray-900 placeholder:text-gray-300 placeholder:font-normal placeholder:tracking-normal"
              maxLength={8}
            />
            <div className="flex gap-2">
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 rounded-xl bg-accent px-6 py-3 font-display font-semibold text-white transition hover:bg-accent-dark disabled:opacity-50 sm:flex-none"
              >
                {submitting ? 'Adding…' : 'Add'}
              </button>
              <button
                type="button"
                onClick={() => { setShowForm(false); setError('') }}
                className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-500 transition hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Vehicle list */}
      {loading ? (
        <div className="space-y-3">
          {[1, 2].map(i => (
            <div key={i} className="rounded-2xl bg-white p-5 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="skeleton h-12 w-32" />
                <div className="skeleton h-4 w-24" />
              </div>
            </div>
          ))}
        </div>
      ) : vehicles.length === 0 && !showForm ? (
        <div className="animate-fade-in-up rounded-2xl border-2 border-dashed border-gray-200 bg-white p-12 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-100">
            <svg className="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
            </svg>
          </div>
          <h3 className="font-display text-lg font-semibold text-gray-700">No vehicles yet</h3>
          <p className="mt-1 text-sm text-gray-500">Add your vehicle registration to buy permits</p>
          <button
            onClick={() => setShowForm(true)}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 font-display font-semibold text-white transition hover:bg-accent-dark"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
            Add Your First Vehicle
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {vehicles.map((v, i) => (
            <div key={v.id} className={`animate-fade-in-up stagger-${i + 1} flex items-center justify-between rounded-2xl bg-white p-5 shadow-sm card-hover`}>
              <div className="flex items-center gap-4">
                <span className="plate-badge">{v.vrm}</span>
                {v.isPrimary && (
                  <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-semibold text-accent">Primary</span>
                )}
              </div>
              <div className="flex items-center gap-2">
                {deleteId === v.id ? (
                  <div className="flex items-center gap-2 animate-fade-in">
                    <span className="text-xs text-gray-500">Delete?</span>
                    <button onClick={() => deleteVehicle(v.id)} className="rounded-lg bg-red-500 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-red-600">Yes</button>
                    <button onClick={() => setDeleteId(null)} className="rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-600 transition hover:bg-gray-200">No</button>
                  </div>
                ) : (
                  <button onClick={() => setDeleteId(v.id)} className="rounded-lg p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-500">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" /></svg>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
