import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAdmin } from '@/lib/admin'

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const { error } = await requireAdmin()
  if (error) return error

  const body = await req.json()
  const data: any = {}
  if (body.status) data.status = body.status

  const ticket = await prisma.seasonTicket.update({ where: { id: params.id }, data })
  return NextResponse.json(ticket)
}
