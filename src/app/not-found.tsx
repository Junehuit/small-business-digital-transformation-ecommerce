import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-wide text-brand-700">404</p>
      <h1 className="mt-3 font-display text-3xl font-semibold text-slate-900">Page not found</h1>
      <p className="mt-3 text-slate-600">
        The link may be outdated, or the product slug changed after a merchant edit.
      </p>
      <Link
        href="/shop"
        className="mt-8 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
      >
        Browse the shop
      </Link>
    </main>
  );
}
