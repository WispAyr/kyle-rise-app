import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import crypto from 'crypto'

export async function POST(req: Request) {
  const { email } = await req.json()
  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) return NextResponse.json({ message: 'If that email exists, a magic link has been sent.' })

  const magicToken = crypto.randomBytes(32).toString('hex')
  await prisma.user.update({
    where: { id: user.id },
    data: { magicToken, magicExpires: new Date(Date.now() + 600000) },
  })
  console.log(`Magic link for ${email}: /api/magic-link/verify?token=${magicToken}`)
  return NextResponse.json({ message: 'If that email exists, a magic link has been sent.' })
}
