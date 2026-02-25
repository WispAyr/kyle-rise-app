import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAdmin } from '@/lib/admin'

export async function GET() {
  const { error } = await requireAdmin()
  if (error) return error

  const now = new Date()
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)
  const in7Days = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000)

  const [totalUsers, activePermits, revenueAgg, newUsersThisMonth, expiringPermits, recentTickets] = await Promise.all([
    prisma.user.count(),
    prisma.seasonTicket.count({ where: { status: 'ACTIVE', endDate: { gt: now } } }),
    prisma.seasonTicket.aggregate({ _sum: { amountPaid: true } }),
    prisma.user.count({ where: { createdAt: { gte: startOfMonth } } }),
    prisma.seasonTicket.count({ where: { status: 'ACTIVE', endDate: { gt: now, lte: in7Days } } }),
    prisma.seasonTicket.findMany({
      take: 10,
      orderBy: { createdAt: 'desc' },
      include: { user: { select: { name: true, email: true } }, vehicle: { select: { vrm: true } } },
    }),
  ])

  const totalRevenuePence = revenueAgg._sum.amountPaid ?? 0

  return NextResponse.json({
    totalUsers,
    activePermits,
    totalRevenue: (totalRevenuePence / 100).toFixed(2),
    totalRevenuePence,
    newUsersThisMonth,
    expiringPermits,
    recentTickets,
  })
}
