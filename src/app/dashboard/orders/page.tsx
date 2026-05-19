import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireMerchant } from "@/lib/auth/guards";
import { formatMoney } from "@/lib/money";
import { OrderStatusBadge } from "@/components/dashboard/OrderStatusBadge";

export default async function DashboardOrdersPage() {
  const session = await requireMerchant();

  const orders = await prisma.order.findMany({
    where: {
      items: {
        some: {
          product: { merchantId: session.sub },
        },
      },
    },
    orderBy: { createdAt: "desc" },
    take: 100,
    include: {
      items: { include: { product: true } },
    },
  });

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-3xl font-semibold text-slate-900">Orders</h1>
        <p className="mt-2 text-slate-600">
          Fulfillment queue scoped to orders that include your SKUs.
        </p>
      </header>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-slate-100 text-sm">
          <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">Order</th>
              <th className="px-4 py-3">Buyer</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {orders.map((o) => (
              <tr key={o.id} className="align-middle">
                <td className="px-4 py-3">
                  <p className="font-mono text-xs text-slate-500">{o.id}</p>
                  <p className="text-xs text-slate-500">
                    {new Date(o.createdAt).toLocaleString()}
                  </p>
                </td>
                <td className="px-4 py-3 text-slate-700">
                  {o.user?.email ?? o.guestEmail ?? "—"}
                  <div className="text-xs text-slate-500">{o.shippingCity}</div>
                </td>
                <td className="px-4 py-3 font-semibold text-slate-900">
                  {formatMoney(o.totalCents)}
                </td>
                <td className="px-4 py-3">
                  <OrderStatusBadge status={o.status} />
                </td>
                <td className="px-4 py-3 text-right">
                  <Link
                    href={`/dashboard/orders/${o.id}`}
                    className="font-semibold text-brand-700 hover:text-brand-900"
                  >
                    Open →
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {orders.length === 0 ? (
          <p className="px-4 py-10 text-center text-sm text-slate-600">No orders yet.</p>
        ) : null}
      </div>
    </div>
  );
}
