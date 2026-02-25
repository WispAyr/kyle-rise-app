import Link from 'next/link'

const navItems = [
  { href: '/admin', label: 'Overview' },
  { href: '/admin/users', label: 'Users' },
  { href: '/admin/tickets', label: 'Tickets' },
  { href: '/admin/retailers', label: 'Retailers' },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-brand-dark text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link href="/admin" className="text-lg font-bold">Kyle Rise Admin</Link>
          <div className="flex gap-4 text-sm">
            {navItems.map(n => (
              <Link key={n.href} href={n.href} className="transition hover:text-accent-light">{n.label}</Link>
            ))}
          </div>
        </div>
      </nav>
      <main className="mx-auto max-w-6xl px-4 py-6">{children}</main>
    </div>
  )
}
