import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const prices = [
    { type: 'DAILY' as const, priceInPence: 500, name: 'Day Pass', description: 'Single day parking' },
    { type: 'WEEKLY_5' as const, priceInPence: 1750, name: '5-Day Weekly', description: 'Monday to Friday parking' },
    { type: 'WEEKLY_7' as const, priceInPence: 2250, name: '7-Day Weekly', description: 'Full week parking' },
    { type: 'MONTHLY' as const, priceInPence: 6500, name: 'Monthly Pass', description: '30 days of parking' },
    { type: 'ANNUAL' as const, priceInPence: 60000, name: 'Annual Pass', description: '12 months of parking' },
  ]

  for (const p of prices) {
    await prisma.ticketPrice.upsert({
      where: { type: p.type },
      update: { priceInPence: p.priceInPence, name: p.name, description: p.description },
      create: p,
    })
  }

  console.log('Seed complete')
}

main().catch(console.error).finally(() => prisma.$disconnect())
