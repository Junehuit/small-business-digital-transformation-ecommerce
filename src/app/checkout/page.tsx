"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/cart/CartProvider";
import { formatMoney } from "@/lib/money";
import { SiteHeader } from "@/components/SiteHeader";

type SessionUser = { id: string; email: string; name: string; role: string };

export default function CheckoutPage() {
  const router = useRouter();
  const { lines, totalCents, clear } = useCart();
  const [me, setMe] = useState<SessionUser | null | undefined>(undefined);
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [shippingLine1, setShippingLine1] = useState("");
  const [shippingCity, setShippingCity] = useState("");
  const [shippingPostal, setShippingPostal] = useState("");
  const [shippingCountry, setShippingCountry] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const res = await fetch("/api/auth/session");
      const data = await res.json();
      if (!cancelled) setMe(data.user ?? null);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const payload = {
        items: lines.map((l) => ({ productId: l.productId, quantity: l.quantity })),
        guestEmail: me ? undefined : guestEmail,
        guestName: me ? undefined : guestName,
        shippingLine1,
        shippingCity,
        shippingPostal,
        shippingCountry,
        notes,
      };
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(typeof data.error === "string" ? data.error : "Checkout failed");
        return;
      }
      clear();
      router.push(`/checkout/done?orderId=${encodeURIComponent(data.orderId)}`);
    } finally {
      setLoading(false);
    }
  }

  const sessionLoading = me === undefined;

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-4xl px-4 py-10">
        <h1 className="font-display text-3xl font-semibold text-slate-900">Checkout</h1>
        <p className="mt-2 text-slate-600">
          Demo flow captures shipping details and marks orders as paid—swap in a processor when ready.
        </p>

        {lines.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <p className="text-slate-600">Nothing to checkout yet.</p>
            <Link href="/shop" className="mt-4 inline-block font-semibold text-brand-700">
              Browse products →
            </Link>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="mt-8 grid gap-8 md:grid-cols-5">
            <div className="space-y-5 md:col-span-3">
              {!sessionLoading && !me ? (
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <h2 className="font-semibold text-slate-900">Guest details</h2>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <label className="block text-sm">
                      <span className="text-slate-600">Full name</span>
                      <input
                        required
                        className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                      />
                    </label>
                    <label className="block text-sm">
                      <span className="text-slate-600">Email</span>
                      <input
                        required
                        type="email"
                        className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                        value={guestEmail}
                        onChange={(e) => setGuestEmail(e.target.value)}
                      />
                    </label>
                  </div>
                  <p className="mt-3 text-xs text-slate-500">
                    Already have an account?{" "}
                    <Link href="/login?next=/checkout" className="font-semibold text-brand-700">
                      Sign in
                    </Link>
                  </p>
                </div>
              ) : null}

              {!sessionLoading && me ? (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 text-sm text-emerald-950">
                  Signed in as <span className="font-semibold">{me.email}</span>. Orders will be tied to
                  your profile.
                </div>
              ) : null}

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h2 className="font-semibold text-slate-900">Shipping</h2>
                <div className="mt-4 grid gap-3">
                  <label className="block text-sm">
                    <span className="text-slate-600">Address line</span>
                    <input
                      required
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                      value={shippingLine1}
                      onChange={(e) => setShippingLine1(e.target.value)}
                    />
                  </label>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className="block text-sm">
                      <span className="text-slate-600">City</span>
                      <input
                        required
                        className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                        value={shippingCity}
                        onChange={(e) => setShippingCity(e.target.value)}
                      />
                    </label>
                    <label className="block text-sm">
                      <span className="text-slate-600">Postal code</span>
                      <input
                        required
                        className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                        value={shippingPostal}
                        onChange={(e) => setShippingPostal(e.target.value)}
                      />
                    </label>
                  </div>
                  <label className="block text-sm">
                    <span className="text-slate-600">Country</span>
                    <input
                      required
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                      value={shippingCountry}
                      onChange={(e) => setShippingCountry(e.target.value)}
                    />
                  </label>
                  <label className="block text-sm">
                    <span className="text-slate-600">Order notes (optional)</span>
                    <textarea
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                    />
                  </label>
                </div>
              </div>
            </div>

            <aside className="space-y-4 md:col-span-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h2 className="font-semibold text-slate-900">Summary</h2>
                <ul className="mt-4 space-y-3 text-sm">
                  {lines.map((l) => (
                    <li key={l.productId} className="flex justify-between gap-3 text-slate-700">
                      <span>
                        {l.name}{" "}
                        <span className="text-slate-500">
                          × {l.quantity}
                        </span>
                      </span>
                      <span className="font-medium text-slate-900">
                        {formatMoney(l.priceCents * l.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-4 text-base font-semibold text-slate-900">
                  <span>Total</span>
                  <span>{formatMoney(totalCents)}</span>
                </div>
              </div>

              {error ? (
                <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-900">
                  {error}
                </div>
              ) : null}

              <button
                type="submit"
                disabled={loading || sessionLoading}
                className="w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800 disabled:bg-slate-400"
              >
                {loading ? "Placing order…" : "Place order"}
              </button>
            </aside>
          </form>
        )}
      </main>
    </>
  );
}
