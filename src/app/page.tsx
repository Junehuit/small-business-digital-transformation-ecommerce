import Link from "next/link";
import { LandingSections } from "@/components/LandingSections";
import { SiteHeader } from "@/components/SiteHeader";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-brand-50 via-white to-slate-50">
          <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-20 md:flex-row md:items-center">
            <div className="flex-1 space-y-6">
              <p className="inline-flex rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-800 ring-1 ring-brand-200">
                Digital transformation · E‑commerce
              </p>
              <h1 className="font-display text-4xl font-semibold tracking-tight text-slate-900 md:text-5xl">
                Run your storefront and daily ops from one calm workspace.
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-slate-600">
                BayoCommerce is a reference implementation for small retailers and studios who want a
                credible online presence without stitching together a dozen subscriptions.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/shop"
                  className="rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-brand-700"
                >
                  Browse demo shop
                </Link>
                <Link
                  href="/register"
                  className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:border-slate-400"
                >
                  Create merchant account
                </Link>
                <Link
                  href="/dashboard"
                  className="rounded-xl px-5 py-3 text-sm font-semibold text-brand-800 hover:text-brand-950"
                >
                  Open dashboard →
                </Link>
              </div>
              <p className="text-sm text-slate-500">
                Demo login: <span className="font-mono text-slate-700">merchant@demo.local</span> /
                <span className="font-mono text-slate-700"> demo123456</span>
              </p>
            </div>
            <div className="flex-1 rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/60">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm text-slate-500">
                  <span>Today</span>
                  <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-800">
                    Live preview data
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-xs font-medium uppercase text-slate-500">Orders</p>
                    <p className="mt-2 font-display text-3xl font-semibold text-slate-900">28</p>
                    <p className="mt-1 text-xs text-emerald-700">+12% vs last week</p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-xs font-medium uppercase text-slate-500">Low stock SKUs</p>
                    <p className="mt-2 font-display text-3xl font-semibold text-slate-900">3</p>
                    <p className="mt-1 text-xs text-amber-700">Review before weekend rush</p>
                  </div>
                </div>
                <div className="rounded-2xl border border-dashed border-brand-200 bg-brand-50/40 p-4 text-sm text-brand-900">
                  Plug in payments, carriers, and accounting exports when you are ready—the schema and
                  APIs are structured for incremental adoption.
                </div>
              </div>
            </div>
          </div>
        </section>
        <LandingSections />
      </main>
      <footer className="border-t border-slate-200 bg-white py-10 text-center text-sm text-slate-500">
        Reference implementation for educational use. Swap SQLite for MySQL using{" "}
        <code className="rounded bg-slate-100 px-1">database/schema.mysql.sql</code> + Prisma provider.
      </footer>
    </>
  );
}
