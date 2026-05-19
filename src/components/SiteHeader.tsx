import Link from "next/link";
import { useCart } from "@/components/cart/CartProvider";

export function SiteHeader() {
  const { totalQuantity } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="font-display text-lg font-semibold tracking-tight text-slate-900">
          Bayo<span className="text-brand-600">Commerce</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-slate-700">
          <Link href="/shop" className="hover:text-brand-700">
            Shop
          </Link>
          <Link href="/login" className="hidden hover:text-brand-700 sm:inline">
            Sign in
          </Link>
          <Link
            href="/cart"
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-3 py-1.5 text-white hover:bg-slate-800"
          >
            Cart
            {totalQuantity > 0 ? (
              <span className="rounded-full bg-brand-500 px-2 py-0.5 text-xs font-semibold text-white">
                {totalQuantity}
              </span>
            ) : null}
          </Link>
        </nav>
      </div>
    </header>
  );
}
