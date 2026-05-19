import { prisma } from "@/lib/prisma";
import { requireCustomerAccount } from "@/lib/auth/guards";
import { formatMoney } from "@/lib/money";
import { OrderStatusBadge } from "@/components/dashboard/OrderStatusBadge";

export default async function AccountOrdersPage() {
  const session = await requireCustomerAccount();

  const orders = await prisma.order.findMany({
    where: { userId: session.sub },
    orderBy: { createdAt: "desc" },
    include: { items: { include: { product: true } } },
    take: 50,
  });

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-3xl font-semibold text-slate-900">My orders</h1>
        <p className="mt-2 text-slate-600">Orders placed while signed in attach here automatically.</p>
      </header>

      <div className="space-y-4">
        {orders.map((o) => (
          <article key={o.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-mono text-xs text-slate-500">{o.id}</p>
                <p className="text-sm text-slate-600">{new Date(o.createdAt).toLocaleString()}</p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <OrderStatusBadge status={o.status} />
                <p className="text-lg font-semibold text-slate-900">{formatMoney(o.totalCents)}</p>
              </div>
            </div>
            <ul className="mt-4 divide-y divide-slate-100 text-sm">
              {o.items.map((line) => (
                <li key={line.id} className="flex justify-between gap-3 py-2">
                  <span className="text-slate-800">{line.product.name}</span>
                  <span className="text-slate-600">
                    {line.quantity} × {formatMoney(line.unitPriceCents)}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      {orders.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600">
          No orders on file yet.
        </p>
      ) : null}
    </div>
  );
}
