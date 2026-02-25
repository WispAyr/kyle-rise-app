import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAdmin } from '@/lib/admin'

export async function GET(req: NextRequest) {
  const { error } = await requireAdmin()
  if (error) return error

  const status = req.nextUrl.searchParams.get('status')
  const where = status ? { status: status as any } : {}

  const tickets = await prisma.seasonTicket.findMany({
    where,
    orderBy: { createdAt: 'desc' },
    include: {
      user: { select: { id: true, name: true, email: true } },
      vehicle: { select: { vrm: true } },
    },
  })

  return NextResponse.json(tickets)
}
