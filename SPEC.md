# Kyle Rise App — Customer Portal & Season Ticket Platform

## Overview
Mobile-first web app at app.kyle-rise.info for Kyle Rise car park customers.
Users can register, purchase season tickets (weekly/monthly), link to retailer codes
for staff discounts, and manage their parking. Eventually becomes the "AyrMiles" loyalty platform.

## Tech Stack
- **Frontend:** Next.js 14+ (App Router), Tailwind CSS, mobile-first PWA
- **Backend:** Next.js API routes (serverless-ready)
- **Database:** PostgreSQL (existing on PU2, db: `kyle_rise_app`)
- **ORM:** Prisma
- **Auth:** NextAuth.js (email/password + magic links)
- **Payments:** Stripe (test keys available)
- **Whitelist Sync:** Monday.com GraphQL API (board 1893468235)
- **Port:** 3800 (dev), deployed behind nginx on VPS

## Core Features

### 1. User Authentication
- Email/password registration with email verification
- Forgot password flow (email reset link)
- Magic link login option
- Profile management (name, email, phone)
- Session management with JWT

### 2. Vehicle Management
- Add/remove vehicles (VRM/registration number)
- Primary vehicle selection
- VRM validation (UK format)
- Multiple vehicles per account

### 3. Season Tickets
Types:
- **Daily** — single day pass
- **Weekly** — 7 consecutive days
- **Monthly** — calendar month
- **Annual** — 12 months

Each ticket has:
- `id`, `userId`, `vehicleVrm`, `type`, `startDate`, `endDate`
- `retailerCodeId` (nullable — links to retailer discount)
- `stripePaymentId`, `status` (active/expired/cancelled/pending)
- `mondayItemId` (synced whitelist entry)

### 4. Retailer Codes System
Retailers (shops, businesses near Kyle Rise) get a code that offers their staff discounted parking.

**Retailer entity:**
- `id`, `name`, `code` (e.g. "TESCO2026"), `contactEmail`
- `maxUsers` — max staff who can use this code
- `discountPercent` — discount off standard price
- `allowedTicketTypes` — which ticket types (e.g. weekly, monthly only)
- `active`, `validFrom`, `validUntil`

**Flow:**
1. User registers normally
2. At checkout, enters retailer code (optional)
3. System validates: code exists, active, not exceeded maxUsers
4. Applies discount to price
5. Links the season ticket to the retailer code
6. Tracks usage per retailer (how many active tickets per code)

**Admin can:**
- Create/edit/disable retailer codes
- Set max users, discount %, allowed ticket types
- View usage per retailer (which staff, which vehicles, active tickets)

### 5. Stripe Payment Integration
- Checkout session for ticket purchase
- Webhook for payment confirmation
- Auto-activate ticket on successful payment
- Receipts via Stripe
- Refund support (admin)

**Stripe keys (TEST):**
- Publishable: `pk_test_REDACTED`
- Secret: `sk_test_REDACTED`

### 6. Monday.com Whitelist Sync
When a season ticket is activated:
1. Create/update item on Monday.com board 1893468235
2. Item name = VRM
3. Columns: site_code=KRS01, permit_type=SEASON, valid_from, valid_until, email, retailer_code
4. When ticket expires → update Monday status to expired
5. POS syncs whitelists from Monday every 10 minutes (existing flow)

**Monday API key:** `eyJhbGciOiJIUzI1NiJ9.eyJ0aWQiOjQ5NjA4MTgxNSwiYWFpIjoxMSwidWlkIjo3NDE4Njk1NiwiaWFkIjoiMjAyNS0wNC0wNlQxNjozOTowMy4wMDBaIiwicGVyIjoibWU6d3JpdGUiLCJhY3RpZCI6Mjg4Mjg1NTQsInJnbiI6ImV1YzEifQ.GaMX3Dom4zX3dpsfMgpEizvQ27Key9YkTz3TW1XE-zg`
**Board ID:** 1893468235

### 7. Admin Dashboard
Simple admin section (separate auth role):
- View all users, tickets, payments
- Manage retailer codes (CRUD)
- View ticket analytics (active, revenue, by retailer)
- Manual ticket creation/extension
- Whitelist sync status

## Database Schema (Prisma)

```prisma
model User {
  id            String   @id @default(cuid())
  email         String   @unique
  passwordHash  String?
  name          String?
  phone         String?
  emailVerified Boolean  @default(false)
  role          Role     @default(USER)
  vehicles      Vehicle[]
  tickets       SeasonTicket[]
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
}

enum Role {
  USER
  ADMIN
}

model Vehicle {
  id        String   @id @default(cuid())
  vrm       String   // Registration number
  userId    String
  user      User     @relation(fields: [userId], references: [id])
  isPrimary Boolean  @default(false)
  tickets   SeasonTicket[]
  createdAt DateTime @default(now())
}

model RetailerCode {
  id                String   @id @default(cuid())
  name              String   // Business name
  code              String   @unique // e.g. "TESCO2026"
  contactEmail      String?
  maxUsers          Int      @default(50)
  discountPercent   Int      @default(0) // 0-100
  allowedTicketTypes String[] // ["weekly", "monthly"]
  active            Boolean  @default(true)
  validFrom         DateTime?
  validUntil        DateTime?
  tickets           SeasonTicket[]
  createdAt         DateTime @default(now())
  updatedAt         DateTime @updatedAt
}

model SeasonTicket {
  id              String       @id @default(cuid())
  userId          String
  user            User         @relation(fields: [userId], references: [id])
  vehicleId       String
  vehicle         Vehicle      @relation(fields: [vehicleId], references: [id])
  vehicleVrm      String       // Denormalized for quick lookup
  type            TicketType
  startDate       DateTime
  endDate         DateTime
  status          TicketStatus @default(PENDING)
  retailerCodeId  String?
  retailerCode    RetailerCode? @relation(fields: [retailerCodeId], references: [id])
  stripeSessionId String?
  stripePaymentId String?
  amountPaid      Int          // pence
  mondayItemId    String?      // Monday.com whitelist item ID
  createdAt       DateTime     @default(now())
  updatedAt       DateTime     @updatedAt
}

enum TicketType {
  DAILY
  WEEKLY
  MONTHLY
  ANNUAL
}

enum TicketStatus {
  PENDING
  ACTIVE
  EXPIRED
  CANCELLED
}

model TicketPrice {
  id              String     @id @default(cuid())
  type            TicketType
  priceInPence    Int
  name            String     // "Weekly Pass", "Monthly Pass"
  description     String?
  active          Boolean    @default(true)
}
```

## Pages (Mobile-First)

### Public
- `/` — Landing page (Kyle Rise branding, CTA to register/login)
- `/login` — Email/password + magic link
- `/register` — Name, email, password, verify email
- `/forgot-password` — Email reset flow
- `/reset-password/[token]` — Set new password

### Authenticated (User)
- `/dashboard` — My active tickets, quick buy
- `/vehicles` — Manage vehicles
- `/buy` — Browse ticket types, select vehicle, enter retailer code, pay
- `/buy/checkout` — Stripe checkout
- `/buy/success` — Payment confirmation
- `/tickets` — Ticket history
- `/tickets/[id]` — Ticket detail
- `/profile` — Edit profile

### Admin
- `/admin` — Overview dashboard
- `/admin/users` — User management
- `/admin/tickets` — All tickets
- `/admin/retailers` — Retailer code management
- `/admin/analytics` — Revenue, usage stats

## Design
- Mobile-first, clean, modern
- Kyle Rise / Parkwise branding (dark blue #1a365d, accent teal #38b2ac)
- Large touch targets
- Simple flows — buy a ticket in 3 taps
- PWA manifest for "Add to Home Screen"

## Environment Variables
```
DATABASE_URL=postgresql://noc@localhost:5432/kyle_rise_app
NEXTAUTH_SECRET=<generate>
NEXTAUTH_URL=http://localhost:3800
STRIPE_SECRET_KEY=sk_test_REDACTED
STRIPE_PUBLISHABLE_KEY=pk_test_REDACTED
STRIPE_WEBHOOK_SECRET=<from stripe cli>
MONDAY_API_KEY=eyJhbGciOiJIUzI1NiJ9.eyJ0aWQiOjQ5NjA4MTgxNSwiYWFpIjoxMSwidWlkIjo3NDE4Njk1NiwiaWFkIjoiMjAyNS0wNC0wNlQxNjozOTowMy4wMDBaIiwicGVyIjoibWU6d3JpdGUiLCJhY3RpZCI6Mjg4Mjg1NTQsInJnbiI6ImV1YzEifQ.GaMX3Dom4zX3dpsfMgpEizvQ27Key9YkTz3TW1XE-zg
MONDAY_WHITELIST_BOARD_ID=1893468235
SITE_CODE=KRS01
```
