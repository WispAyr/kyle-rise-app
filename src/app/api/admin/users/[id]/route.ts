import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAdmin } from '@/lib/admin'

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const { error } = await requireAdmin()
  if (error) return error

  const user = await prisma.user.findUnique({
    where: { id: params.id },
    include: {
      vehicles: true,
      tickets: { include: { vehicle: true }, orderBy: { createdAt: 'desc' } },
    },
  })
  if (!user) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json(user)
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const { error } = await requireAdmin()
  if (error) return error

  const body = await req.json()
  const data: any = {}
  if (body.role) data.role = body.role
  if (body.name !== undefined) data.name = body.name

  const user = await prisma.user.update({ where: { id: params.id }, data })
  return NextResponse.json(user)
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  const { error } = await requireAdmin()
  if (error) return error

  await prisma.user.delete({ where: { id: params.id } })
  return NextResponse.json({ success: true })
}
