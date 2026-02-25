import { TicketType } from '@prisma/client'

export function getTicketEndDate(startDate: Date, type: TicketType): Date {
  const end = new Date(startDate)
  switch (type) {
    case 'DAILY': end.setDate(end.getDate() + 1); break
    case 'WEEKLY_5': end.setDate(end.getDate() + 5); break
    case 'WEEKLY_7': end.setDate(end.getDate() + 7); break
    case 'MONTHLY': end.setMonth(end.getMonth() + 1); break
    case 'ANNUAL': end.setFullYear(end.getFullYear() + 1); break
  }
  return end
}
