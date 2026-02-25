import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions)
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const userId = (session.user as any).id
  const vehicle = await prisma.vehicle.findFirst({ where: { id: params.id, userId } })
  if (!vehicle) return NextResponse.json({ error: 'Vehicle not found' }, { status: 404 })

  await prisma.vehicle.delete({ where: { id: params.id } })

  // If deleted was primary, make the next one primary
  if (vehicle.isPrimary) {
    const next = await prisma.vehicle.findFirst({ where: { userId }, orderBy: { createdAt: 'asc' } })
    if (next) await prisma.vehicle.update({ where: { id: next.id }, data: { isPrimary: true } })
  }

  return NextResponse.json({ message: 'Vehicle removed' })
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions)
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const userId = (session.user as any).id
  const { isPrimary } = await req.json()

  if (isPrimary) {
    // Unset all others first
    await prisma.vehicle.updateMany({ where: { userId }, data: { isPrimary: false } })
  }

  const vehicle = await prisma.vehicle.update({
    where: { id: params.id },
    data: { isPrimary },
  })
  return NextResponse.json(vehicle)
}
