'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'

export default function TicketDetailPage() {
  const { id } = useParams<{ id: string }>()

  return (
    <div className="space-y-6">
      <div className="animate-fade-in-up">
        <Link href="/tickets" className="mb-4 inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 transition">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>
          Back to permits
        </Link>
        <h1 className="font-display text-2xl font-bold text-brand-dark">Permit Details</h1>
        <p className="mt-1 text-sm text-gray-500">Reference: {id}</p>
      </div>

      <div className="animate-fade-in-up stagger-1 rounded-2xl bg-white p-6 shadow-sm">
        <div className="flex items-center justify-center py-8">
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-100">
              <svg className="h-7 w-7 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 6v.75m0 3v.75m0 3v.75m0 3V18m-9-5.25h5.25M7.5 15h3M3.375 5.25c-.621 0-1.125.504-1.125 1.125v3.026a2.999 2.999 0 010 5.198v3.026c0 .621.504 1.125 1.125 1.125h17.25c.621 0 1.125-.504 1.125-1.125v-3.026a2.999 2.999 0 010-5.198V6.375c0-.621-.504-1.125-1.125-1.125H3.375z" />
              </svg>
            </div>
            <p className="text-sm text-gray-500">Permit details loading…</p>
            <div className="mt-3 skeleton h-4 w-48 mx-auto" />
            <div className="mt-2 skeleton h-4 w-32 mx-auto" />
          </div>
        </div>
      </div>
    </div>
  )
}
