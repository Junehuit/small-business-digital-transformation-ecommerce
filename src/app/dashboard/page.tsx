import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireMerchant } from "@/lib/auth/guards";
import { formatMoney } from "@/lib/money";

export default async function DashboardHomePage() {
  const session = await requireMerchant();

  const [productCount, lowStock, recentOrders] = await Promise.all([
    prisma.product.count({ where: { merchantId: session.sub } }),
    prisma.product.count({
      where: { merchantId: session.sub, stock: { lte: 5 }, published: true },
    }),
    prisma.order.findMany({
      where: {
        items: { some: { product: { merchantId: session.sub } } },
      },
      orderBy: { createdAt: "desc" },
      take: 5,
      include: { items: { include: { product: true } } },
    }),
  ]);

  const approxRevenue =
    await prisma.orderItem.findMany({
      where: { product: { merchantId: session.sub }, order: { status: { not: "CANCELLED" } } },
      select: { unitPriceCents: true, quantity: true },
    }).then((rows) => rows.reduce((s, r) => s + r.unitPriceCents * r.quantity, 0));

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold text-slate-900">Overview</h1>
          <p className="mt-2 text-slate-600">
            Snapshot of catalog health and the latest orders touching your SKUs.
          </p>
        </div>
        <Link
          href="/dashboard/products/new"
          className="rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
        >
          New product
        </Link>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">SKUs</p>
          <p className="mt-3 font-display text-3xl font-semibold text-slate-900">{productCount}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Low stock alerts
          </p>
          <p className="mt-3 font-display text-3xl font-semibold text-slate-900">{lowStock}</p>
          <p className="mt-2 text-xs text-amber-700">Threshold ≤ 5 units</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Lifetime captured revenue
          </p>
          <p className="mt-3 font-display text-3xl font-semibold text-slate-900">
            {formatMoney(approxRevenue)}
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Sum of line totals on non-cancelled orders (demo).
          </p>
        </div>
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-xl font-semibold text-slate-900">Recent orders</h2>
          <Link href="/dashboard/orders" className="text-sm font-semibold text-brand-700">
            View all →
          </Link>
        </div>
        {recentOrders.length === 0 ? (
          <p className="mt-6 text-sm text-slate-600">No orders yet—share your storefront link.</p>
        ) : (
          <ul className="mt-4 divide-y divide-slate-100">
            {recentOrders.map((o) => (
              <li key={o.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div>
                  <p className="font-mono text-xs text-slate-500">{o.id}</p>
                  <p className="text-sm text-slate-700">{formatMoney(o.totalCents)}</p>
                </div>
                <Link
                  href={`/dashboard/orders/${o.id}`}
                  className="text-sm font-semibold text-brand-700 hover:text-brand-900"
                >
                  Open →
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
