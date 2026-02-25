import Link from 'next/link'

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-100 px-6 py-4">
        <div className="mx-auto max-w-3xl flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-display font-bold text-brand-dark text-lg">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-white text-sm font-bold">KR</span>
            Kyle Rise
          </Link>
          <Link href="/" className="text-sm text-gray-500 hover:text-accent transition">
            ← Back to home
          </Link>
        </div>
      </header>

      {/* Content */}
      <article className="mx-auto max-w-3xl px-6 py-12">
        {children}
      </article>

      {/* Footer */}
      <footer className="border-t border-gray-100 px-6 py-8 text-center text-sm text-gray-400">
        <p>LCPM (Local Car Park Management Ltd) · Kyle Rise, Ayr, Scotland</p>
        <p className="mt-1">
          <Link href="/privacy" className="hover:text-accent transition">Privacy</Link>
          {' · '}
          <Link href="/terms" className="hover:text-accent transition">Terms</Link>
          {' · '}
          <Link href="/cookies" className="hover:text-accent transition">Cookies</Link>
          {' · '}
          <Link href="/acceptable-use" className="hover:text-accent transition">Acceptable Use</Link>
        </p>
      </footer>
    </main>
  )
}
