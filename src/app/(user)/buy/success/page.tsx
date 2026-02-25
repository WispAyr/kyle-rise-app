import Link from 'next/link'

export default function SuccessPage() {
  return (
    <div className="text-center">
      <h1 className="mb-4 text-2xl font-bold text-brand-dark">Payment Successful!</h1>
      <p className="mb-6 text-gray-500">Your permit is now active.</p>
      <Link href="/dashboard" className="rounded-lg bg-accent px-6 py-3 font-semibold text-white transition hover:bg-accent-dark">
        Go to Dashboard
      </Link>
    </div>
  )
}
