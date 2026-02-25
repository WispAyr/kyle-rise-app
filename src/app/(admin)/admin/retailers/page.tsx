'use client'

import { useEffect, useState } from 'react'

function formatDate(d: string | null) {
  if (!d) return '—'
  return new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

const emptyForm = { name: '', code: '', contactEmail: '', maxUsers: 50, discountPercent: 20, allowedTicketTypes: [] as string[], validFrom: '', validUntil: '' }
const ticketTypes = ['DAILY', 'WEEKLY_5', 'WEEKLY_7', 'MONTHLY', 'ANNUAL']

export default function AdminRetailersPage() {
  const [retailers, setRetailers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [editId, setEditId] = useState<string | null>(null)

  const fetchRetailers = () => {
    setLoading(true)
    fetch('/api/admin/retailers').then(r => r.json()).then(d => { setRetailers(d); setLoading(false) }).catch(() => setLoading(false))
  }

  useEffect(() => { fetchRetailers() }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const url = editId ? `/api/admin/retailers/${editId}` : '/api/admin/retailers'
    const method = editId ? 'PATCH' : 'POST'
    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, maxUsers: Number(form.maxUsers), discountPercent: Number(form.discountPercent) }),
    })
    setForm(emptyForm)
    setShowForm(false)
    setEditId(null)
    fetchRetailers()
  }

  const startEdit = (r: any) => {
    setForm({
      name: r.name, code: r.code, contactEmail: r.contactEmail || '',
      maxUsers: r.maxUsers, discountPercent: r.discountPercent,
      allowedTicketTypes: r.allowedTicketTypes || [],
      validFrom: r.validFrom ? new Date(r.validFrom).toISOString().slice(0, 10) : '',
      validUntil: r.validUntil ? new Date(r.validUntil).toISOString().slice(0, 10) : '',
    })
    setEditId(r.id)
    setShowForm(true)
  }

  const toggleActive = async (id: string, active: boolean) => {
    await fetch(`/api/admin/retailers/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ active: !active }),
    })
    fetchRetailers()
  }

  const deleteRetailer = async (id: string) => {
    if (!confirm('Delete this retailer code?')) return
    await fetch(`/api/admin/retailers/${id}`, { method: 'DELETE' })
    fetchRetailers()
  }

  const toggleTicketType = (type: string) => {
    setForm(f => ({
      ...f,
      allowedTicketTypes: f.allowedTicketTypes.includes(type)
        ? f.allowedTicketTypes.filter(t => t !== type)
        : [...f.allowedTicketTypes, type],
    }))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold text-brand-dark">Manage Retailers</h1>
        <button
          onClick={() => { setForm(emptyForm); setEditId(null); setShowForm(!showForm) }}
          className="rounded-xl bg-brand-dark px-4 py-2 text-sm font-medium text-white hover:bg-brand-dark/90 transition"
        >
          {showForm ? 'Cancel' : '+ New Code'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="rounded-2xl bg-white p-6 shadow-sm space-y-4">
          <h2 className="font-display text-lg font-semibold text-brand-dark">{editId ? 'Edit' : 'Create'} Retailer Code</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <input required placeholder="Name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-dark/20" />
            <input required placeholder="Code" value={form.code} onChange={e => setForm(f => ({ ...f, code: e.target.value.toUpperCase() }))} className="rounded-xl border border-gray-200 px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-brand-dark/20" />
            <input placeholder="Contact Email" type="email" value={form.contactEmail} onChange={e => setForm(f => ({ ...f, contactEmail: e.target.value }))} className="rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-dark/20" />
            <input placeholder="Max Users" type="number" value={form.maxUsers} onChange={e => setForm(f => ({ ...f, maxUsers: Number(e.target.value) }))} className="rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-dark/20" />
            <input placeholder="Discount %" type="number" value={form.discountPercent} onChange={e => setForm(f => ({ ...f, discountPercent: Number(e.target.value) }))} className="rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-dark/20" />
            <div className="flex flex-col gap-1">
              <label className="text-xs text-gray-400">Valid From</label>
              <input type="date" value={form.validFrom} onChange={e => setForm(f => ({ ...f, validFrom: e.target.value }))} className="rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-dark/20" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs text-gray-400">Valid Until</label>
              <input type="date" value={form.validUntil} onChange={e => setForm(f => ({ ...f, validUntil: e.target.value }))} className="rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-dark/20" />
            </div>
          </div>
          <div>
            <label className="text-xs text-gray-400 mb-1 block">Allowed Ticket Types</label>
            <div className="flex gap-2 flex-wrap">
              {ticketTypes.map(type => (
                <button key={type} type="button" onClick={() => toggleTicketType(type)}
                  className={`rounded-lg px-3 py-1 text-xs font-medium transition ${form.allowedTicketTypes.includes(type) ? 'bg-brand-dark text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
                >{type}</button>
              ))}
            </div>
          </div>
          <button type="submit" className="rounded-xl bg-brand-dark px-6 py-2 text-sm font-medium text-white hover:bg-brand-dark/90 transition">
            {editId ? 'Update' : 'Create'}
          </button>
        </form>
      )}

      <div className="rounded-2xl bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b bg-gray-50 text-left text-gray-400">
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Code</th>
              <th className="px-4 py-3 font-medium">Discount</th>
              <th className="px-4 py-3 font-medium">Usage</th>
              <th className="px-4 py-3 font-medium">Max</th>
              <th className="px-4 py-3 font-medium">Valid</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Actions</th>
            </tr></thead>
            <tbody>
              {loading ? Array.from({ length: 3 }).map((_, i) => (
                <tr key={i} className="border-b"><td colSpan={8} className="px-4 py-3"><div className="skeleton h-5 w-full" /></td></tr>
              )) : retailers.length === 0 ? (
                <tr><td colSpan={8} className="px-4 py-8 text-center text-gray-400">No retailer codes</td></tr>
              ) : retailers.map(r => (
                <tr key={r.id} className="border-b border-gray-50">
                  <td className="px-4 py-3 font-medium">{r.name}</td>
                  <td className="px-4 py-3 font-mono text-xs">{r.code}</td>
                  <td className="px-4 py-3">{r.discountPercent}%</td>
                  <td className="px-4 py-3 text-center">{r.usageCount}</td>
                  <td className="px-4 py-3 text-center">{r.maxUsers}</td>
                  <td className="px-4 py-3 text-gray-400 text-xs">{formatDate(r.validFrom)} – {formatDate(r.validUntil)}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${r.active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>{r.active ? 'Active' : 'Inactive'}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <button onClick={() => startEdit(r)} className="rounded-lg border border-gray-200 px-2 py-1 text-xs hover:bg-gray-100 transition">Edit</button>
                      <button onClick={() => toggleActive(r.id, r.active)} className="rounded-lg border border-gray-200 px-2 py-1 text-xs hover:bg-gray-100 transition">{r.active ? 'Disable' : 'Enable'}</button>
                      <button onClick={() => deleteRetailer(r.id)} className="rounded-lg border border-red-200 px-2 py-1 text-xs text-red-600 hover:bg-red-50 transition">Delete</button>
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
