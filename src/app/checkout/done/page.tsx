import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";

type Props = { searchParams?: { orderId?: string } };

export default function CheckoutDonePage({ searchParams }: Props) {
  const orderId = searchParams?.orderId;

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-xl px-4 py-16 text-center">
        <div className="rounded-3xl border border-emerald-200 bg-emerald-50/70 px-6 py-10">
          <p className="text-sm font-semibold uppercase tracking-wide text-emerald-800">Thank you</p>
          <h1 className="mt-3 font-display text-3xl font-semibold text-slate-900">
            Order received
          </h1>
          {orderId ? (
            <p className="mt-4 break-all font-mono text-sm text-slate-700">
              Reference: <span className="font-semibold">{orderId}</span>
            </p>
          ) : null}
          <p className="mt-4 text-slate-600">
            Merchants can track fulfillment from the dashboard. Customers will see richer email
            confirmations once outbound mail is wired up.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/shop"
              className="rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-700"
            >
              Keep shopping
            </Link>
            <Link
              href="/dashboard/orders"
              className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:border-slate-400"
            >
              Merchant order queue
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
