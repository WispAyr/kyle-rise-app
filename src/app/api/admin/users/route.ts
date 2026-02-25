import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAdmin } from '@/lib/admin'

export async function GET(req: NextRequest) {
  const { error } = await requireAdmin()
  if (error) return error

  const search = req.nextUrl.searchParams.get('search') || ''
  const where = search
    ? { OR: [
        { name: { contains: search, mode: 'insensitive' as const } },
        { email: { contains: search, mode: 'insensitive' as const } },
      ] }
    : {}

  const users = await prisma.user.findMany({
    where,
    orderBy: { createdAt: 'desc' },
    select: {
      id: true, name: true, email: true, role: true, createdAt: true,
      _count: { select: { vehicles: true, tickets: true } },
      tickets: { where: { status: 'ACTIVE' }, select: { id: true } },
    },
  })

  return NextResponse.json(users.map(u => ({
    id: u.id, name: u.name, email: u.email, role: u.role, createdAt: u.createdAt,
    vehicleCount: u._count.vehicles,
    ticketCount: u._count.tickets,
    activePermits: u.tickets.length,
  })))
}
