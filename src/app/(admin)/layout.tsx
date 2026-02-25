'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { signOut } from 'next-auth/react'

const navItems = [
  { href: '/admin', label: 'Overview', icon: '📊' },
  { href: '/admin/users', label: 'Users', icon: '👥' },
  { href: '/admin/tickets', label: 'Tickets', icon: '🎫' },
  { href: '/admin/retailers', label: 'Retailers', icon: '🏪' },
  { href: '/admin/analytics', label: 'Analytics', icon: '📈' },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <div className="min-h-screen bg-surface">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-gray-100 bg-white lg:block">
        <div className="flex h-full flex-col">
          <div className="flex items-center gap-2 border-b border-gray-100 px-6 py-5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-dark">
              <span className="text-sm font-bold text-white">A</span>
            </div>
            <div>
              <p className="font-display text-sm font-bold text-brand-dark">Kyle Rise</p>
              <p className="text-xs text-gray-400">Admin Panel</p>
            </div>
          </div>
          <nav className="flex-1 space-y-1 px-3 py-4">
            {navItems.map(item => {
              const active = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                    active ? 'bg-brand-dark/5 text-brand-dark' : 'text-gray-500 hover:bg-gray-50'
                  }`}
                >
                  <span>{item.icon}</span>
                  {item.label}
                </Link>
              )
            })}
          </nav>
          <div className="border-t border-gray-100 p-3 space-y-1">
            <Link href="/dashboard" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-500 hover:bg-gray-50 transition">
              ← User Dashboard
            </Link>
            <button onClick={() => signOut({ callbackUrl: '/' })} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-500 hover:bg-red-50 hover:text-red-600 transition">
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile header */}
      <header className="sticky top-0 z-20 border-b border-gray-100 bg-white/80 backdrop-blur-lg lg:hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-dark">
              <span className="text-xs font-bold text-white">A</span>
            </div>
            <span className="font-display text-sm font-bold text-brand-dark">Admin</span>
          </div>
          <div className="flex gap-2 text-xs">
            {navItems.map(item => {
              const active = pathname === item.href
              return (
                <Link key={item.href} href={item.href} className={`rounded-lg px-2 py-1.5 transition ${active ? 'bg-brand-dark/10 text-brand-dark font-semibold' : 'text-gray-500'}`}>
                  {item.icon}
                </Link>
              )
            })}
          </div>
        </div>
      </header>

      <main className="lg:ml-64">
        <div className="mx-auto max-w-6xl px-4 py-6 lg:px-8 lg:py-8">
          {children}
        </div>
      </main>
    </div>
  )
}
