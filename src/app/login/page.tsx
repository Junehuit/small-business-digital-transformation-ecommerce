import { Suspense } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { LoginForm } from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-md px-4 py-14">
        <h1 className="font-display text-3xl font-semibold text-slate-900">Sign in</h1>
        <p className="mt-2 text-sm text-slate-600">
          Merchants land in the dashboard after signing in.
        </p>
        <Suspense
          fallback={
            <div className="mt-8 h-40 animate-pulse rounded-2xl border border-slate-200 bg-white" />
          }
        >
          <LoginForm />
        </Suspense>
        <p className="mt-6 text-center text-sm text-slate-600">
          New here?{" "}
          <Link href="/register" className="font-semibold text-brand-700">
            Create an account
          </Link>
        </p>
      </main>
    </>
  );
}
