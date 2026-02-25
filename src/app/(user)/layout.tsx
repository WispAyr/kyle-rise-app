import Link from 'next/link'

const navItems = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/vehicles', label: 'Vehicles' },
  { href: '/buy', label: 'Buy Permit' },
  { href: '/tickets', label: 'Tickets' },
  { href: '/profile', label: 'Profile' },
]

export default function UserLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-brand-dark text-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <Link href="/dashboard" className="text-lg font-bold">Kyle Rise</Link>
          <div className="flex gap-4 text-sm">
            {navItems.map(n => (
              <Link key={n.href} href={n.href} className="transition hover:text-accent-light">{n.label}</Link>
            ))}
          </div>
        </div>
      </nav>
      <main className="mx-auto max-w-5xl px-4 py-6">{children}</main>
    </div>
  )
}
