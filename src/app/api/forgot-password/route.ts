import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import crypto from 'crypto'

export async function POST(req: Request) {
  const { email } = await req.json()
  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) return NextResponse.json({ message: 'If that email exists, a reset link has been sent.' })

  const resetToken = crypto.randomBytes(32).toString('hex')
  await prisma.user.update({
    where: { id: user.id },
    data: { resetToken, resetExpires: new Date(Date.now() + 3600000) },
  })
  // In production: send email with link /reset-password/${resetToken}
  console.log(`Reset token for ${email}: ${resetToken}`)
  return NextResponse.json({ message: 'If that email exists, a reset link has been sent.' })
}
