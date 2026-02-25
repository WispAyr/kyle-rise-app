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

const tabs = ['All', 'ACTIVE', 'PENDING', 'EXPIRED', 'CANCELLED']

export default function AdminTicketsPage() {
  const [tickets, setTickets] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('All')

  const fetchTickets = (status?: string) => {
    setLoading(true)
    const url = status && status !== 'All' ? `/api/admin/tickets?status=${status}` : '/api/admin/tickets'
    fetch(url).then(r => r.json()).then(d => { setTickets(d); setLoading(false) }).catch(() => setLoading(false))
  }

  useEffect(() => { fetchTickets() }, [])

  const handleFilter = (tab: string) => {
    setFilter(tab)
    fetchTickets(tab)
  }

  const updateStatus = async (id: string, status: string) => {
    await fetch(`/api/admin/tickets/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    })
    fetchTickets(filter)
  }

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold text-brand-dark">Manage Tickets</h1>

      <div className="flex gap-2 flex-wrap">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => handleFilter(tab)}
            className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
              filter === tab ? 'bg-brand-dark text-white' : 'bg-white text-gray-500 hover:bg-gray-100 shadow-sm'
            }`}
          >
            {tab === 'All' ? 'All' : tab.charAt(0) + tab.slice(1).toLowerCase()}
          </button>
        ))}
      </div>

      <div className="rounded-2xl bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b bg-gray-50 text-left text-gray-400">
              <th className="px-4 py-3 font-medium">User</th>
              <th className="px-4 py-3 font-medium">VRM</th>
              <th className="px-4 py-3 font-medium">Type</th>
              <th className="px-4 py-3 font-medium">Start</th>
              <th className="px-4 py-3 font-medium">End</th>
              <th className="px-4 py-3 font-medium">Amount</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Actions</th>
            </tr></thead>
            <tbody>
              {loading ? Array.from({ length: 5 }).map((_, i) => (
                <tr key={i} className="border-b"><td colSpan={8} className="px-4 py-3"><div className="skeleton h-5 w-full" /></td></tr>
              )) : tickets.length === 0 ? (
                <tr><td colSpan={8} className="px-4 py-8 text-center text-gray-400">No tickets found</td></tr>
              ) : tickets.map(t => (
                <tr key={t.id} className="border-b border-gray-50">
                  <td className="px-4 py-3">{t.user?.name || t.user?.email}</td>
                  <td className="px-4 py-3 font-mono text-xs">{t.vehicle?.vrm || t.vehicleVrm}</td>
                  <td className="px-4 py-3">{t.type}</td>
                  <td className="px-4 py-3 text-gray-400">{formatDate(t.startDate)}</td>
                  <td className="px-4 py-3 text-gray-400">{formatDate(t.endDate)}</td>
                  <td className="px-4 py-3">£{(t.amountPaid / 100).toFixed(2)}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${statusColors[t.status] || ''}`}>{t.status}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      {t.status !== 'ACTIVE' && (
                        <button onClick={() => updateStatus(t.id, 'ACTIVE')} className="rounded-lg bg-green-50 px-2 py-1 text-xs text-green-700 hover:bg-green-100 transition">Activate</button>
                      )}
                      {t.status !== 'CANCELLED' && (
                        <button onClick={() => updateStatus(t.id, 'CANCELLED')} className="rounded-lg bg-red-50 px-2 py-1 text-xs text-red-700 hover:bg-red-100 transition">Cancel</button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
