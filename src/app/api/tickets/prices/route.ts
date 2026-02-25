import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const prices = await prisma.ticketPrice.findMany({
    where: { active: true },
    orderBy: { priceInPence: 'asc' },
  })
  return NextResponse.json(prices)
}
