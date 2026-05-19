import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatMoney } from "@/lib/money";
import { SiteHeader } from "@/components/SiteHeader";
import { AddToCartButton } from "@/components/AddToCartButton";

type Props = { params: Promise<{ slug: string }> };

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;

  const product = await prisma.product.findFirst({
    where: { slug, published: true },
    include: { category: true },
  });

  if (!product) notFound();

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-6 text-sm text-slate-500">
          <Link href="/shop" className="hover:text-brand-700">
            ← Back to shop
          </Link>
        </div>

        <div className="grid gap-10 md:grid-cols-2">
          <div className="relative aspect-square overflow-hidden rounded-3xl border border-slate-200 bg-slate-100">
            {product.imageUrl ? (
              <Image
                src={product.imageUrl}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width:768px) 100vw, 50vw"
                priority
              />
            ) : null}
          </div>

          <div className="flex flex-col gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">
                {product.category?.name ?? "Uncategorized"}
              </p>
              <h1 className="mt-2 font-display text-4xl font-semibold text-slate-900">
                {product.name}
              </h1>
              <p className="mt-4 text-lg text-slate-600">{product.description}</p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-baseline justify-between gap-4">
                <p className="text-2xl font-semibold text-slate-900">
                  {formatMoney(product.priceCents)}
                </p>
                <p className="text-sm text-slate-600">
                  {product.stock > 0 ? (
                    <span className="text-emerald-700">{product.stock} in stock</span>
                  ) : (
                    <span className="text-rose-700">Out of stock</span>
                  )}
                </p>
              </div>

              <AddToCartButton
                disabled={product.stock <= 0}
                product={{
                  productId: product.id,
                  slug: product.slug,
                  name: product.name,
                  priceCents: product.priceCents,
                  imageUrl: product.imageUrl,
                }}
              />
              <p className="mt-3 text-xs text-slate-500">
                Cart persists locally in this demo; sign in at checkout to attach orders to your
                account.
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
