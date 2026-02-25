import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAdmin } from '@/lib/admin'

export async function GET() {
  const { error } = await requireAdmin()
  if (error) return error

  const retailers = await prisma.retailerCode.findMany({
    orderBy: { createdAt: 'desc' },
    include: { _count: { select: { tickets: true } } },
  })

  return NextResponse.json(retailers.map(r => ({
    ...r,
    usageCount: r._count.tickets,
    _count: undefined,
  })))
}

export async function POST(req: NextRequest) {
  const { error } = await requireAdmin()
  if (error) return error

  const body = await req.json()
  const retailer = await prisma.retailerCode.create({
    data: {
      name: body.name,
      code: body.code,
      contactEmail: body.contactEmail || null,
      maxUsers: body.maxUsers || 50,
      discountPercent: body.discountPercent || 20,
      allowedTicketTypes: body.allowedTicketTypes || [],
      active: true,
      validFrom: body.validFrom ? new Date(body.validFrom) : null,
      validUntil: body.validUntil ? new Date(body.validUntil) : null,
    },
  })

  return NextResponse.json(retailer, { status: 201 })
}
