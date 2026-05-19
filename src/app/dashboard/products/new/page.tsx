import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireMerchant } from "@/lib/auth/guards";
import { ProductEditorForm } from "@/components/dashboard/ProductEditorForm";

export default async function NewProductPage() {
  await requireMerchant();
  const categories = await prisma.category.findMany({ orderBy: { name: "asc" } });

  return (
    <div className="space-y-6">
      <div className="text-sm text-slate-500">
        <Link href="/dashboard/products" className="hover:text-brand-700">
          ← Back to products
        </Link>
      </div>
      <header>
        <h1 className="font-display text-3xl font-semibold text-slate-900">New product</h1>
        <p className="mt-2 text-slate-600">Slug becomes the public URL segment under /shop/[slug].</p>
      </header>
      <ProductEditorForm categories={categories} mode="create" />
    </div>
  );
}
