# Small Business Digital Transformation and E‑Commerce Platform

Production-minded **reference implementation**: storefront, guest/customer checkout, merchant dashboard, inventory, and order fulfillment basics. Defaults to **SQLite** via Prisma for zero-config local development; a **MySQL DDL mirror** lives in `database/schema.mysql.sql` for XAMPP-style deployments.

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** for UI
- **Prisma ORM** + SQLite (`file:./dev.db`) by default
- **JWT session cookie** (`jose`) + **bcrypt** password hashing

## Quick start

```bash
cd small-business-digital-transformation-ecommerce
cp .env.example .env
npm install
npm run db:push
npm run db:seed
npm run dev
```

Open [http://localhost:3040](http://localhost:3040).

### Demo accounts (after seed)

| Role | Email | Password |
|------|-------|----------|
| Merchant | `merchant@demo.local` | `demo123456` |
| Customer | `customer@demo.local` | `demo123456` |

## Project layout

| Area | Path |
|------|------|
| Prisma schema | `prisma/schema.prisma` |
| MySQL reference DDL | `database/schema.mysql.sql` |
| Storefront | `/shop`, `/shop/[slug]`, `/cart`, `/checkout` |
| Merchant dashboard | `/dashboard`, `/dashboard/products`, `/dashboard/orders` |
| Customer orders | `/account/orders` |
| Auth API | `/api/auth/*` |

## Database notes

- **SQLite**: `DATABASE_URL="file:./dev.db"` (ignored by git once created).
- **MySQL**: point `DATABASE_URL` at a MySQL URL and switch Prisma `provider` to `mysql`, then `prisma db push` or apply `database/schema.mysql.sql` and introspect—pick the workflow your team prefers.

## Payment integrations

Checkout currently marks orders **`PAID`** after validation to keep the demo runnable without secrets. Replace `/api/checkout` with your PSP (Stripe, PayPal, etc.): create **`PENDING`** orders, confirm payment server-side, then flip status and decrement inventory in one transaction.

## Scope recap

- Merchant CRUD on products (slug, pricing in cents, stock, publish flag, category, image URL).
- Cart persisted in **localStorage** (demo simplicity).
- Orders store shipping snapshot + optional notes; merchants update lifecycle status (`PENDING` → `FULFILLED`, etc.).
- Role-aware routing: merchants use `/dashboard`, customers use `/account/orders`.

See the original concept brief in the sections below.

---

## Overview (concept)

A platform concept focused on helping small businesses modernize storefronts, operations, payments, inventory, and customer engagement—centering simplicity, interoperability, and total cost transparency.

## Goals

- **Unify fragmented tools.** Combine catalog, checkout, fulfillment basics, CRM-light, and omnichannel touches where it reduces manual work.
- **Accelerate credible online presence.** Offer templates and guided setup that prioritize performance, accessibility, SEO fundamentals, and mobile-first UX.
- **Operationalize commerce.** Tie orders to workflows (packing slips, refunds, subscriptions or preorders depending on roadmap) without ERP complexity unless needed.

## Intended audience

- Retailers, artisans, specialty food sellers, services with paid bookings or deposits
- Franchise-light multi-location setups that still behave like SMBs administratively

## Success criteria

- A non-technical owner can operate day-to-day without an agency retainer—while preserving paths to customization for partners developers.
