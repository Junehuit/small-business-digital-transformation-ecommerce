"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/cart/CartProvider";
import { formatMoney } from "@/lib/money";
import { SiteHeader } from "@/components/SiteHeader";

export default function CartPage() {
  const { lines, setQuantity, removeItem, totalCents } = useCart();

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-4xl px-4 py-10">
        <h1 className="font-display text-3xl font-semibold text-slate-900">Cart</h1>
        <p className="mt-2 text-slate-600">Review items before checkout.</p>

        {lines.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <p className="text-slate-600">Your cart is empty.</p>
            <Link href="/shop" className="mt-4 inline-block font-semibold text-brand-700 hover:text-brand-900">
              Continue shopping →
            </Link>
          </div>
        ) : (
          <div className="mt-8 space-y-4">
            {lines.map((line) => (
              <div
                key={line.productId}
                className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                  {line.imageUrl ? (
                    <Image src={line.imageUrl} alt={line.name} fill className="object-cover" sizes="112px" />
                  ) : null}
                </div>
                <div className="flex flex-1 flex-col justify-between gap-2">
                  <div>
                    <Link
                      href={`/shop/${line.slug}`}
                      className="font-semibold text-slate-900 hover:text-brand-700"
                    >
                      {line.name}
                    </Link>
                    <p className="text-sm text-slate-600">{formatMoney(line.priceCents)} each</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <label className="flex items-center gap-2 text-sm text-slate-700">
                      Qty
                      <input
                        type="number"
                        min={1}
                        className="w-20 rounded-lg border border-slate-300 px-2 py-1 text-sm"
                        value={line.quantity}
                        onChange={(e) => setQuantity(line.productId, Number(e.target.value))}
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => removeItem(line.productId)}
                      className="text-sm font-semibold text-rose-700 hover:text-rose-900"
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <div className="text-right font-semibold text-slate-900">
                  {formatMoney(line.priceCents * line.quantity)}
                </div>
              </div>
            ))}

            <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-900 px-5 py-4 text-white">
              <span className="text-sm font-medium text-slate-200">Estimated total</span>
              <span className="font-display text-2xl font-semibold">{formatMoney(totalCents)}</span>
            </div>

            <Link
              href="/checkout"
              className="block rounded-xl bg-brand-600 px-5 py-3 text-center text-sm font-semibold text-white hover:bg-brand-700"
            >
              Proceed to checkout
            </Link>
          </div>
        )}
      </main>
    </>
  );
}
