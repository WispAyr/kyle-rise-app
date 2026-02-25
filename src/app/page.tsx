import Link from 'next/link'

function CarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 17h14M5 17a2 2 0 01-2-2v-4a1 1 0 011-1h1l2-4h10l2 4h1a1 1 0 011 1v4a2 2 0 01-2 2M5 17v1a1 1 0 001 1h1a1 1 0 001-1v-1m8 0v1a1 1 0 001 1h1a1 1 0 001-1v-1" />
      <circle cx="7.5" cy="14.5" r="1.5" />
      <circle cx="16.5" cy="14.5" r="1.5" />
    </svg>
  )
}

function ShieldIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  )
}

function TicketIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 9a3 3 0 013 3 3 3 0 01-3 3v4h20v-4a3 3 0 010-6V5H2v4z" />
      <path d="M13 5v2m0 4v2m0 4v2" />
    </svg>
  )
}

function ClockIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  )
}

const features = [
  { icon: TicketIcon, title: 'Season Tickets', desc: 'Daily, weekly, or monthly — pick what suits you and save.' },
  { icon: CarIcon, title: 'Your Vehicles', desc: 'Add your cars and manage them all in one place.' },
  { icon: ShieldIcon, title: 'Safe & Secure', desc: 'Payments handled by Stripe. Simple, safe, sorted.' },
  { icon: ClockIcon, title: 'Ready Straight Away', desc: 'Your permit starts the moment you buy it. No fuss.' },
]

export default function HomePage() {
  return (
    <main className="min-h-screen bg-brand-dark text-white overflow-hidden">
      {/* Nav */}
      <nav className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/20">
            <span className="text-lg font-bold text-accent-light">P</span>
          </div>
          <span className="text-lg font-display font-bold tracking-tight">Kyle Rise</span>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/login" className="px-4 py-2 text-sm font-medium text-gray-300 transition hover:text-white">
            Sign In
          </Link>
          <Link href="/register" className="rounded-full bg-accent px-5 py-2 text-sm font-semibold text-white transition hover:bg-accent-dark hover:shadow-lg hover:shadow-accent/25">
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative px-6 pt-16 pb-24 sm:pt-24 sm:pb-32">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-accent/5 blur-3xl" />
          <div className="absolute top-1/2 -left-20 h-60 w-60 rounded-full bg-accent/8 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 h-40 w-40 rounded-full bg-purple-500/5 blur-3xl" />
          {/* Grid pattern */}
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
        </div>

        <div className="relative mx-auto max-w-4xl text-center">
          <div className="animate-fade-in-up mb-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm text-accent-light">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-light animate-pulse" />
            An app by Local Connect
          </div>

          <h1 className="animate-fade-in-up stagger-1 text-5xl font-display font-extrabold leading-[1.1] tracking-tight sm:text-7xl">
            Parking made{' '}
            <span className="bg-gradient-to-r from-accent-light via-accent to-teal-300 bg-clip-text text-transparent">
              easy
            </span>
          </h1>

          <p className="animate-fade-in-up stagger-2 mx-auto mt-6 max-w-xl text-lg text-gray-400 leading-relaxed sm:text-xl">
            Season tickets for Kyle Rise Car Park, right from your phone. No machines, no hassle — just park and go.
          </p>

          <div className="animate-fade-in-up stagger-3 mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link href="/register" className="group relative w-full overflow-hidden rounded-full bg-accent px-8 py-4 text-center font-display font-semibold text-white transition-all hover:bg-accent-dark hover:shadow-xl hover:shadow-accent/20 sm:w-auto">
              <span className="relative z-10">Get Started — It&apos;s Free</span>
              <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform group-hover:translate-x-full duration-700" />
            </Link>
            <Link href="/login" className="glass w-full rounded-full px-8 py-4 text-center font-display font-semibold text-white transition hover:bg-white/15 sm:w-auto">
              Sign In →
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="relative px-6 pb-24">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f, i) => (
              <div key={f.title} className={`animate-fade-in-up stagger-${i + 1} glass rounded-2xl p-6 transition hover:bg-white/10`}>
                <f.icon className="mb-4 h-8 w-8 text-accent-light" />
                <h3 className="mb-2 font-display font-semibold text-white">{f.title}</h3>
                <p className="text-sm leading-relaxed text-gray-400">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="border-t border-white/5 px-6 py-12">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <p className="text-sm text-gray-500">Located at</p>
            <p className="font-display font-semibold text-gray-300">Kyle Rise, Ayr</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Payments powered by</p>
            <p className="font-display font-semibold text-gray-300">Stripe</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Managed by</p>
            <p className="font-display font-semibold text-gray-300">Local Connect</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 px-6 py-8 text-center text-sm text-gray-600">
        <div className="mb-3 flex flex-wrap items-center justify-center gap-4">
          <Link href="/privacy" className="hover:text-gray-400 transition">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-gray-400 transition">Terms &amp; Conditions</Link>
          <Link href="/cookies" className="hover:text-gray-400 transition">Cookies</Link>
        </div>
        <p>© {new Date().getFullYear()} Kyle Rise Car Park. An app by Local Connect.</p>
        <p className="mt-1 text-gray-700">LCPM (Local Car Park Management Ltd)</p>
      </footer>
    </main>
  )
}
