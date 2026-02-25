import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAdmin } from '@/lib/admin'

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const { error } = await requireAdmin()
  if (error) return error

  const body = await req.json()
  const data: any = {}
  if (body.priceInPence !== undefined) data.priceInPence = body.priceInPence
  if (body.name !== undefined) data.name = body.name
  if (body.description !== undefined) data.description = body.description
  if (body.active !== undefined) data.active = body.active

  const price = await prisma.ticketPrice.update({ where: { id: params.id }, data })
  return NextResponse.json(price)
}
