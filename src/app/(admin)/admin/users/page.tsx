'use client'

import { useEffect, useState } from 'react'

function formatDate(d: string) {
  return new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<any[]>([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [detail, setDetail] = useState<any>(null)

  const fetchUsers = (q = '') => {
    setLoading(true)
    fetch(`/api/admin/users?search=${encodeURIComponent(q)}`)
      .then(r => r.json())
      .then(d => { setUsers(d); setLoading(false) })
      .catch(() => setLoading(false))
  }

  useEffect(() => { fetchUsers() }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    fetchUsers(search)
  }

  const toggleRole = async (id: string, currentRole: string) => {
    const newRole = currentRole === 'ADMIN' ? 'USER' : 'ADMIN'
    await fetch(`/api/admin/users/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role: newRole }),
    })
    fetchUsers(search)
  }

  const viewDetail = async (id: string) => {
    const r = await fetch(`/api/admin/users/${id}`)
    const d = await r.json()
    setDetail(d)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="font-display text-2xl font-bold text-brand-dark">Manage Users</h1>
        <form onSubmit={handleSearch} className="flex gap-2">
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search users..."
            className="rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-dark/20"
          />
          <button type="submit" className="rounded-xl bg-brand-dark px-4 py-2 text-sm font-medium text-white hover:bg-brand-dark/90 transition">Search</button>
        </form>
      </div>

      {detail && (
        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg font-semibold text-brand-dark">{detail.name || detail.email}</h2>
            <button onClick={() => setDetail(null)} className="text-sm text-gray-400 hover:text-gray-600">✕ Close</button>
          </div>
          <div className="grid gap-2 text-sm mb-4">
            <p><span className="text-gray-400">Email:</span> {detail.email}</p>
            <p><span className="text-gray-400">Role:</span> {detail.role}</p>
            <p><span className="text-gray-400">Joined:</span> {formatDate(detail.createdAt)}</p>
          </div>
          {detail.vehicles?.length > 0 && (
            <div className="mb-4">
              <h3 className="text-sm font-semibold text-gray-600 mb-2">Vehicles</h3>
              <div className="flex gap-2 flex-wrap">
                {detail.vehicles.map((v: any) => (
                  <span key={v.id} className="rounded-lg bg-gray-100 px-3 py-1 text-sm font-mono">{v.vrm}</span>
                ))}
              </div>
            </div>
          )}
          {detail.tickets?.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-gray-600 mb-2">Tickets</h3>
              <div className="space-y-2">
                {detail.tickets.map((t: any) => (
                  <div key={t.id} className="flex items-center gap-3 rounded-lg bg-gray-50 px-3 py-2 text-sm">
                    <span className="font-mono">{t.vehicleVrm}</span>
                    <span>{t.type}</span>
                    <span>£{(t.amountPaid / 100).toFixed(2)}</span>
                    <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                      t.status === 'ACTIVE' ? 'bg-green-100 text-green-700' :
                      t.status === 'CANCELLED' ? 'bg-red-100 text-red-700' :
                      t.status === 'PENDING' ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-600'
                    }`}>{t.status}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      <div className="rounded-2xl bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b bg-gray-50 text-left text-gray-400">
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Email</th>
              <th className="px-4 py-3 font-medium">Role</th>
              <th className="px-4 py-3 font-medium">Vehicles</th>
              <th className="px-4 py-3 font-medium">Active Permits</th>
              <th className="px-4 py-3 font-medium">Joined</th>
              <th className="px-4 py-3 font-medium">Actions</th>
            </tr></thead>
            <tbody>
              {loading ? Array.from({ length: 5 }).map((_, i) => (
                <tr key={i} className="border-b"><td colSpan={7} className="px-4 py-3"><div className="skeleton h-5 w-full" /></td></tr>
              )) : users.length === 0 ? (
                <tr><td colSpan={7} className="px-4 py-8 text-center text-gray-400">No users found</td></tr>
              ) : users.map(u => (
                <tr key={u.id} className="border-b border-gray-50 hover:bg-gray-50/50 cursor-pointer" onClick={() => viewDetail(u.id)}>
                  <td className="px-4 py-3 font-medium text-brand-dark">{u.name || '—'}</td>
                  <td className="px-4 py-3 text-gray-500">{u.email}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${u.role === 'ADMIN' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-600'}`}>{u.role}</span>
                  </td>
                  <td className="px-4 py-3 text-center">{u.vehicleCount}</td>
                  <td className="px-4 py-3 text-center">{u.activePermits}</td>
                  <td className="px-4 py-3 text-gray-400">{formatDate(u.createdAt)}</td>
                  <td className="px-4 py-3" onClick={e => e.stopPropagation()}>
                    <button
                      onClick={() => toggleRole(u.id, u.role)}
                      className="rounded-lg border border-gray-200 px-2 py-1 text-xs hover:bg-gray-100 transition"
                    >
                      {u.role === 'ADMIN' ? 'Demote' : 'Promote'}
                    </button>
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
