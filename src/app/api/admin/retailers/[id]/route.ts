import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAdmin } from '@/lib/admin'

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const { error } = await requireAdmin()
  if (error) return error

  const body = await req.json()
  const data: any = {}
  if (body.name !== undefined) data.name = body.name
  if (body.code !== undefined) data.code = body.code
  if (body.contactEmail !== undefined) data.contactEmail = body.contactEmail
  if (body.maxUsers !== undefined) data.maxUsers = body.maxUsers
  if (body.discountPercent !== undefined) data.discountPercent = body.discountPercent
  if (body.allowedTicketTypes !== undefined) data.allowedTicketTypes = body.allowedTicketTypes
  if (body.active !== undefined) data.active = body.active
  if (body.validFrom !== undefined) data.validFrom = body.validFrom ? new Date(body.validFrom) : null
  if (body.validUntil !== undefined) data.validUntil = body.validUntil ? new Date(body.validUntil) : null

  const retailer = await prisma.retailerCode.update({ where: { id: params.id }, data })
  return NextResponse.json(retailer)
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  const { error } = await requireAdmin()
  if (error) return error

  await prisma.retailerCode.delete({ where: { id: params.id } })
  return NextResponse.json({ success: true })
}
