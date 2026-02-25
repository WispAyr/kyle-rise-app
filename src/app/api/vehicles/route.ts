import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { normalizeVRM, validateVRM } from '@/lib/vrm'

export async function GET() {
  const session = await getServerSession(authOptions)
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const vehicles = await prisma.vehicle.findMany({
    where: { userId: (session.user as any).id },
    orderBy: [{ isPrimary: 'desc' }, { createdAt: 'desc' }],
  })
  return NextResponse.json(vehicles)
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions)
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { vrm } = await req.json()
  if (!vrm) return NextResponse.json({ error: 'VRM is required' }, { status: 400 })

  const normalized = normalizeVRM(vrm)
  if (!validateVRM(normalized)) {
    return NextResponse.json({ error: 'Invalid UK registration number' }, { status: 400 })
  }

  const userId = (session.user as any).id

  // Check if already exists
  const existing = await prisma.vehicle.findUnique({
    where: { userId_vrm: { userId, vrm: normalized } },
  })
  if (existing) return NextResponse.json({ error: 'Vehicle already registered' }, { status: 400 })

  // If first vehicle, make it primary
  const count = await prisma.vehicle.count({ where: { userId } })

  const vehicle = await prisma.vehicle.create({
    data: { vrm: normalized, userId, isPrimary: count === 0 },
  })
  return NextResponse.json(vehicle)
}
