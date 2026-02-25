import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAdmin } from '@/lib/admin'

export async function GET() {
  const { error } = await requireAdmin()
  if (error) return error

  const prices = await prisma.ticketPrice.findMany({ orderBy: { type: 'asc' } })
  return NextResponse.json(prices)
}
