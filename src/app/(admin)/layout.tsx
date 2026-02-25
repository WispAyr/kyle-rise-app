'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSession, signOut } from 'next-auth/react'

const navItems = [
  { href: '/admin', label: 'Overview', icon: '📊' },
  { href: '/admin/users', label: 'Users', icon: '👥' },
  { href: '/admin/tickets', label: 'Tickets', icon: '🎫' },
  { href: '/admin/retailers', label: 'Retailers', icon: '🏪' },
  { href: '/admin/analytics', label: 'Analytics', icon: '📈' },
]

function AccessDenied() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface px-4">
      <div className="mx-auto max-w-md text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-red-50">
          <span className="text-4xl">🔒</span>
        </div>
        <h1 className="mb-2 font-display text-2xl font-bold text-brand-dark">Access Denied</h1>
        <p className="mb-6 text-gray-500">
          Sorry, this area is for site administrators only. If you think you should have access, please get in touch.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link href="/dashboard" className="rounded-xl bg-accent px-6 py-3 font-semibold text-white transition hover:bg-accent-dark">
            Go to Dashboard
          </Link>
          <button onClick={() => signOut({ callbackUrl: '/login' })} className="rounded-xl border border-gray-200 px-6 py-3 font-semibold text-gray-600 transition hover:bg-gray-50">
            Sign Out
          </button>
        </div>
      </div>
    </div>
  )
}

function NotLoggedIn() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface px-4">
      <div className="mx-auto max-w-md text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-amber-50">
          <span className="text-4xl">👋</span>
        </div>
        <h1 className="mb-2 font-display text-2xl font-bold text-brand-dark">Sign In Required</h1>
        <p className="mb-6 text-gray-500">
          You need to sign in to access the admin area.
        </p>
        <Link href="/login" className="inline-block rounded-xl bg-accent px-6 py-3 font-semibold text-white transition hover:bg-accent-dark">
          Sign In
        </Link>
      </div>
    </div>
  )
}

function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface">
      <div className="text-center">
        <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-accent" />
        <p className="text-sm text-gray-400">Loading...</p>
      </div>
    </div>
  )
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const { data: session, status } = useSession()

  if (status === 'loading') return <Loading />
  if (!session?.user) return <NotLoggedIn />
  if ((session.user as any).role !== 'ADMIN') return <AccessDenied />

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
