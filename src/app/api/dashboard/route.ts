import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const session = await getServerSession(authOptions)
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const userId = (session.user as any).id
  const now = new Date()

  const [vehicles, activeTickets, allTickets] = await Promise.all([
    prisma.vehicle.findMany({ where: { userId }, orderBy: [{ isPrimary: 'desc' }, { createdAt: 'desc' }] }),
    prisma.seasonTicket.findMany({
      where: { userId, status: 'ACTIVE', endDate: { gt: now } },
      include: { vehicle: true },
      orderBy: { endDate: 'asc' },
    }),
    prisma.seasonTicket.count({ where: { userId } }),
  ])

  return NextResponse.json({
    vehicles,
    activeTickets,
    stats: {
      activePermits: activeTickets.length,
      vehicles: vehicles.length,
      totalTickets: allTickets,
    },
  })
}
