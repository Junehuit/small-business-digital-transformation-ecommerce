import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatMoney } from "@/lib/money";
import { SiteHeader } from "@/components/SiteHeader";

type Props = {
  searchParams?: { category?: string };
};

export default async function ShopPage({ searchParams }: Props) {
  const categorySlug = searchParams?.category;

  const categories = await prisma.category.findMany({ orderBy: { name: "asc" } });

  const products = await prisma.product.findMany({
    where: {
      published: true,
      ...(categorySlug ? { category: { slug: categorySlug } } : {}),
    },
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="font-display text-3xl font-semibold text-slate-900">Shop</h1>
            <p className="mt-2 max-w-2xl text-slate-600">
              Demo catalog seeded with pantry goods, studio pieces, and a bookable service SKU.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/shop"
              className={`rounded-full px-3 py-1 text-sm font-medium ring-1 ring-slate-200 ${
                !categorySlug ? "bg-slate-900 text-white ring-slate-900" : "bg-white text-slate-700"
              }`}
            >
              All
            </Link>
            {categories.map((c) => (
              <Link
                key={c.id}
                href={`/shop?category=${encodeURIComponent(c.slug)}`}
                className={`rounded-full px-3 py-1 text-sm font-medium ring-1 ring-slate-200 ${
                  categorySlug === c.slug
                    ? "bg-slate-900 text-white ring-slate-900"
                    : "bg-white text-slate-700"
                }`}
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <Link
              key={p.id}
              href={`/shop/${p.slug}`}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="relative aspect-[4/3] bg-slate-100">
                {p.imageUrl ? (
                  <Image
                    src={p.imageUrl}
                    alt={p.name}
                    fill
                    className="object-cover transition duration-300 group-hover:scale-[1.02]"
                    sizes="(max-width:768px) 100vw, 33vw"
                  />
                ) : null}
              </div>
              <div className="space-y-2 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">
                  {p.category?.name ?? "Uncategorized"}
                </p>
                <h2 className="font-display text-lg font-semibold text-slate-900">{p.name}</h2>
                <p className="line-clamp-2 text-sm text-slate-600">{p.description}</p>
                <p className="text-base font-semibold text-slate-900">{formatMoney(p.priceCents)}</p>
              </div>
            </Link>
          ))}
        </div>

        {products.length === 0 ? (
          <p className="mt-16 text-center text-slate-600">No products match this filter.</p>
        ) : null}
      </main>
    </>
  );
}
