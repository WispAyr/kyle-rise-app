import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const session = await getServerSession(authOptions)
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const tickets = await prisma.seasonTicket.findMany({
    where: { userId: (session.user as any).id },
    include: { vehicle: true, retailerCode: { select: { name: true, code: true } } },
    orderBy: { createdAt: 'desc' },
  })
  return NextResponse.json(tickets)
}
