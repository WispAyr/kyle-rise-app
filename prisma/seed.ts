import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // Admin user
  const hash = await bcrypt.hash('admin123', 10)
  await prisma.user.upsert({
    where: { email: 'admin@kylerise.info' },
    update: { role: 'ADMIN', passwordHash: hash, emailVerified: true },
    create: {
      email: 'admin@kylerise.info',
      name: 'Admin',
      passwordHash: hash,
      role: 'ADMIN',
      emailVerified: true,
    },
  })

  // Ticket prices
  const prices = [
    { type: 'DAILY' as const, priceInPence: 500, name: 'Daily Pass', description: '24 hour parking permit' },
    { type: 'WEEKLY_5' as const, priceInPence: 2000, name: 'Weekly (5 Day)', description: 'Mon-Fri parking permit' },
    { type: 'WEEKLY_7' as const, priceInPence: 2500, name: 'Weekly (7 Day)', description: '7 day parking permit' },
    { type: 'MONTHLY' as const, priceInPence: 6000, name: 'Monthly', description: '30 day parking permit' },
    { type: 'ANNUAL' as const, priceInPence: 50000, name: 'Annual', description: '12 month parking permit' },
  ]

  for (const p of prices) {
    await prisma.ticketPrice.upsert({
      where: { type: p.type },
      update: { priceInPence: p.priceInPence, name: p.name, description: p.description },
      create: { ...p, active: true },
    })
  }

  // Retailer code
  await prisma.retailerCode.upsert({
    where: { code: 'TESCO2026' },
    update: {},
    create: {
      name: 'Tesco',
      code: 'TESCO2026',
      contactEmail: 'parking@tesco.com',
      maxUsers: 50,
      discountPercent: 20,
      allowedTicketTypes: ['MONTHLY', 'ANNUAL'],
      active: true,
    },
  })

  console.log('Seed complete')
}

main().catch(console.error).finally(() => prisma.$disconnect())
