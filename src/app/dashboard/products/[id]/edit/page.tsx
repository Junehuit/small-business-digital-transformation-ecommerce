import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireMerchant } from "@/lib/auth/guards";
import { ProductEditorForm } from "@/components/dashboard/ProductEditorForm";

type Props = { params: Promise<{ id: string }> };

export default async function EditProductPage({ params }: Props) {
  const session = await requireMerchant();
  const { id } = await params;

  const [product, categories] = await Promise.all([
    prisma.product.findFirst({
      where: { id, merchantId: session.sub },
      include: { category: true },
    }),
    prisma.category.findMany({ orderBy: { name: "asc" } }),
  ]);

  if (!product) notFound();

  return (
    <div className="space-y-6">
      <div className="text-sm text-slate-500">
        <Link href="/dashboard/products" className="hover:text-brand-700">
          ← Back to products
        </Link>
      </div>
      <header>
        <h1 className="font-display text-3xl font-semibold text-slate-900">Edit product</h1>
        <p className="mt-2 font-mono text-sm text-slate-600">{product.slug}</p>
      </header>
      <ProductEditorForm
        categories={categories}
        mode="edit"
        product={{
          id: product.id,
          name: product.name,
          slug: product.slug,
          description: product.description,
          priceCents: product.priceCents,
          stock: product.stock,
          published: product.published,
          categoryId: product.categoryId,
          imageUrl: product.imageUrl,
        }}
      />
    </div>
  );
}
