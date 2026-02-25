import Link from 'next/link'

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-brand-dark px-4 text-white">
      <div className="mx-auto max-w-lg text-center">
        <div className="mb-6 text-5xl">🅿️</div>
        <h1 className="mb-2 text-4xl font-bold tracking-tight">Kyle Rise</h1>
        <h2 className="mb-1 text-xl font-medium text-accent-light">Car Park</h2>
        <p className="mb-8 text-gray-300">
          Manage your parking permits, vehicles, and tickets — all in one place.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/login"
            className="rounded-lg bg-accent px-6 py-3 font-semibold text-white transition hover:bg-accent-dark"
          >
            Sign In
          </Link>
          <Link
            href="/register"
            className="rounded-lg border border-white/30 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
          >
            Create Account
          </Link>
        </div>
      </div>
    </main>
  )
}
