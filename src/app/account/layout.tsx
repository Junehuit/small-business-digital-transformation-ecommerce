import Link from "next/link";
import { requireCustomerAccount } from "@/lib/auth/guards";
import { SignOutButton } from "@/components/dashboard/SignOutButton";

export default async function AccountLayout({ children }: { children: React.ReactNode }) {
  await requireCustomerAccount();

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Customer</p>
            <nav className="mt-2 flex flex-wrap gap-4 text-sm font-semibold text-slate-800">
              <Link href="/account/orders" className="hover:text-brand-700">
                My orders
              </Link>
              <Link href="/shop" className="hover:text-brand-700">
                Continue shopping
              </Link>
            </nav>
          </div>
          <SignOutButton />
        </div>
      </header>
      <div className="mx-auto max-w-4xl px-4 py-10">{children}</div>
    </div>
  );
}
