'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

const confettiColors = ['#14b8a6', '#5eead4', '#f59e0b', '#8b5cf6', '#ec4899', '#3b82f6']

function ConfettiPiece({ color, delay, left }: { color: string; delay: number; left: number }) {
  return (
    <div
      className="absolute top-0 h-3 w-2 rounded-sm"
      style={{
        backgroundColor: color,
        left: `${left}%`,
        animation: `confetti-fall ${2 + Math.random() * 2}s ease-in ${delay}s forwards`,
        opacity: 0,
      }}
    />
  )
}

export default function SuccessPage() {
  const [showConfetti, setShowConfetti] = useState(false)

  useEffect(() => {
    setShowConfetti(true)
  }, [])

  return (
    <div className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
      {/* Confetti */}
      {showConfetti && (
        <div className="pointer-events-none absolute inset-0">
          {Array.from({ length: 40 }).map((_, i) => (
            <ConfettiPiece
              key={i}
              color={confettiColors[i % confettiColors.length]}
              delay={Math.random() * 0.5}
              left={Math.random() * 100}
            />
          ))}
        </div>
      )}

      <div className="relative text-center animate-fade-in-up">
        {/* Success check */}
        <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-green-100 animate-pulse-glow">
          <svg className="h-12 w-12 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.5 12.75l6 6 9-13.5"
              style={{ strokeDasharray: 100, strokeDashoffset: 100, animation: 'check-draw 0.6s ease-out 0.3s forwards' }}
            />
          </svg>
        </div>

        <h1 className="font-display text-3xl font-bold text-brand-dark">Payment Successful! 🎉</h1>
        <p className="mt-3 text-lg text-gray-500">Your parking permit is now active</p>

        <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm animate-fade-in-up stagger-2">
          <h3 className="font-display font-semibold text-brand-dark mb-3">What happens next?</h3>
          <ul className="space-y-3 text-left text-sm text-gray-600">
            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-accent/10 text-xs font-bold text-accent">1</span>
              <span>Your permit is <strong className="text-gray-900">immediately active</strong> — no action needed</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-accent/10 text-xs font-bold text-accent">2</span>
              <span>You&apos;ll receive a <strong className="text-gray-900">confirmation email</strong> with your permit details</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-accent/10 text-xs font-bold text-accent">3</span>
              <span>View your active permits anytime in the <strong className="text-gray-900">Permits</strong> section</span>
            </li>
          </ul>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center animate-fade-in-up stagger-3">
          <Link href="/dashboard" className="rounded-xl bg-accent px-8 py-3.5 font-display font-semibold text-white transition hover:bg-accent-dark active:scale-[0.98]">
            Go to Dashboard
          </Link>
          <Link href="/tickets" className="rounded-xl border border-gray-200 bg-white px-8 py-3.5 font-display font-semibold text-gray-700 transition hover:bg-gray-50">
            View My Permits
          </Link>
        </div>
      </div>
    </div>
  )
}
