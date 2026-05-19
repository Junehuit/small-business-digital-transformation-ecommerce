import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth/session";
import { productUpsertSchema } from "@/lib/validation";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session || (session.role !== "MERCHANT" && session.role !== "ADMIN")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const parsed = productUpsertSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid product data" }, { status: 400 });
  }

  const clash = await prisma.product.findUnique({ where: { slug: parsed.data.slug } });
  if (clash) return NextResponse.json({ error: "Slug already in use" }, { status: 409 });

  const product = await prisma.product.create({
    data: {
      name: parsed.data.name,
      slug: parsed.data.slug,
      description: parsed.data.description ?? "",
      priceCents: parsed.data.priceCents,
      stock: parsed.data.stock,
      published: parsed.data.published,
      imageUrl: parsed.data.imageUrl ?? "",
      categoryId: parsed.data.categoryId ?? null,
      merchantId: session.sub,
    },
  });

  return NextResponse.json({ product });
}
