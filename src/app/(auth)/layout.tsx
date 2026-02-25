import Link from 'next/link'

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-brand-dark">
      {/* Left panel - branding (desktop only) */}
      <div className="hidden lg:flex lg:w-1/2 lg:flex-col lg:justify-between lg:p-12">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/20">
            <span className="text-lg font-bold text-accent-light">P</span>
          </div>
          <span className="font-display text-lg font-bold text-white tracking-tight">Kyle Rise</span>
        </Link>

        <div className="max-w-md">
          <h2 className="font-display text-4xl font-bold leading-tight text-white">
            Your parking,{' '}
            <span className="bg-gradient-to-r from-accent-light to-accent bg-clip-text text-transparent">
              simplified
            </span>
          </h2>
          <p className="mt-4 text-lg text-gray-400 leading-relaxed">
            Digital permits, vehicle management, and instant activation — everything you need in one place.
          </p>
        </div>

        <p className="text-sm text-gray-600">© {new Date().getFullYear()} Local Connect</p>
      </div>

      {/* Right panel - form */}
      <div className="flex w-full items-center justify-center px-6 py-12 lg:w-1/2">
        {/* Mobile logo */}
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center justify-center gap-2 lg:hidden">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/20">
                <span className="text-lg font-bold text-accent-light">P</span>
              </div>
              <span className="font-display text-lg font-bold text-white tracking-tight">Kyle Rise</span>
            </Link>
          </div>

          <div className="rounded-2xl bg-white p-8 shadow-2xl shadow-black/20 animate-fade-in-up">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}
