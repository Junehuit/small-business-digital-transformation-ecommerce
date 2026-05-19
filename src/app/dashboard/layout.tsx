import Link from "next/link";
import { requireMerchant } from "@/lib/auth/guards";
import { SignOutButton } from "@/components/dashboard/SignOutButton";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  await requireMerchant();

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="border-b border-slate-200 bg-white md:hidden">
        <div className="mx-auto flex max-w-6xl flex-wrap gap-2 px-4 py-3 text-sm font-semibold text-slate-800">
          <Link href="/dashboard" className="rounded-lg px-2 py-1 hover:bg-slate-50">
            Overview
          </Link>
          <Link href="/dashboard/products" className="rounded-lg px-2 py-1 hover:bg-slate-50">
            Products
          </Link>
          <Link href="/dashboard/orders" className="rounded-lg px-2 py-1 hover:bg-slate-50">
            Orders
          </Link>
          <Link href="/shop" className="rounded-lg px-2 py-1 hover:bg-slate-50">
            Storefront
          </Link>
        </div>
      </nav>
      <div className="mx-auto flex max-w-6xl gap-8 px-4 py-8">
        <aside className="hidden w-56 shrink-0 md:block">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Merchant</p>
            <nav className="mt-4 flex flex-col gap-2 text-sm font-medium text-slate-700">
              <Link href="/dashboard" className="rounded-lg px-2 py-1 hover:bg-slate-50">
                Overview
              </Link>
              <Link href="/dashboard/products" className="rounded-lg px-2 py-1 hover:bg-slate-50">
                Products
              </Link>
              <Link href="/dashboard/orders" className="rounded-lg px-2 py-1 hover:bg-slate-50">
                Orders
              </Link>
              <Link href="/shop" className="rounded-lg px-2 py-1 hover:bg-slate-50">
                View storefront
              </Link>
            </nav>
            <div className="mt-6">
              <SignOutButton />
            </div>
          </div>
        </aside>
        <div className="flex-1 pb-12">{children}</div>
      </div>
    </div>
  );
}
