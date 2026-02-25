export default function AdminPage() {
  return (
    <>
      <h1 className="mb-6 text-2xl font-bold text-brand-dark">Admin Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-4">
        {[
          { label: 'Total Users', value: '—' },
          { label: 'Active Permits', value: '—' },
          { label: 'Open Tickets', value: '—' },
          { label: 'Revenue (MTD)', value: '—' },
        ].map(c => (
          <div key={c.label} className="rounded-xl bg-white p-6 shadow">
            <p className="text-sm text-gray-500">{c.label}</p>
            <p className="mt-1 text-3xl font-bold text-brand-dark">{c.value}</p>
          </div>
        ))}
      </div>
    </>
  )
}
