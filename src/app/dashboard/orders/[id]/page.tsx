import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireMerchant } from "@/lib/auth/guards";
import { formatMoney } from "@/lib/money";
import { OrderStatusBadge } from "@/components/dashboard/OrderStatusBadge";
import { MerchantOrderActions } from "@/components/dashboard/MerchantOrderActions";

type Props = { params: Promise<{ id: string }> };

export default async function DashboardOrderDetailPage({ params }: Props) {
  const session = await requireMerchant();
  const { id } = await params;

  const order = await prisma.order.findUnique({
    where: { id },
    include: {
      items: { include: { product: true } },
      user: true,
    },
  });

  if (!order) notFound();

  const touchesMerchant = order.items.some((i) => i.product.merchantId === session.sub);
  if (!touchesMerchant) notFound();

  const myLines = order.items.filter((i) => i.product.merchantId === session.sub);

  return (
    <div className="space-y-6">
      <div className="text-sm text-slate-500">
        <Link href="/dashboard/orders" className="hover:text-brand-700">
          ← Back to orders
        </Link>
      </div>

      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="font-mono text-xs text-slate-500">{order.id}</p>
          <h1 className="font-display text-3xl font-semibold text-slate-900">Order detail</h1>
          <p className="mt-2 text-sm text-slate-600">
            Placed {new Date(order.createdAt).toLocaleString()}
          </p>
        </div>
        <div className="flex flex-col items-end gap-3">
          <OrderStatusBadge status={order.status} />
          <MerchantOrderActions orderId={order.id} currentStatus={order.status} />
        </div>
      </header>

      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Customer</h2>
          <p className="mt-3 text-slate-900">{order.user?.name ?? order.guestName ?? "Guest"}</p>
          <p className="text-sm text-slate-700">{order.user?.email ?? order.guestEmail}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Ship to</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-800">
            {order.shippingLine1}
            <br />
            {order.shippingCity}, {order.shippingPostal}
            <br />
            {order.shippingCountry}
          </p>
          {order.notes ? (
            <p className="mt-3 rounded-xl bg-slate-50 p-3 text-sm text-slate-700">
              <span className="font-semibold text-slate-900">Notes: </span>
              {order.notes}
            </p>
          ) : null}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="font-display text-xl font-semibold text-slate-900">Your line items</h2>
        <ul className="mt-4 divide-y divide-slate-100">
          {myLines.map((line) => (
            <li key={line.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
              <div>
                <p className="font-semibold text-slate-900">{line.product.name}</p>
                <p className="text-xs text-slate-500">{line.product.slug}</p>
              </div>
              <div className="text-right text-sm">
                <p className="text-slate-700">
                  {line.quantity} × {formatMoney(line.unitPriceCents)}
                </p>
                <p className="font-semibold text-slate-900">
                  {formatMoney(line.unitPriceCents * line.quantity)}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex justify-between border-t border-slate-100 pt-4 text-base font-semibold text-slate-900">
          <span>Order total (all merchants)</span>
          <span>{formatMoney(order.totalCents)}</span>
        </div>
      </section>
    </div>
  );
}
