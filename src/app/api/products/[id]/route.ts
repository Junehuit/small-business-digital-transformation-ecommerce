import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth/session";
import { productUpsertSchema } from "@/lib/validation";

type Params = { params: Promise<{ id: string }> };

async function requireMerchant() {
  const session = await getSession();
  if (!session || (session.role !== "MERCHANT" && session.role !== "ADMIN")) {
    return null;
  }
  return session;
}

export async function GET(_req: Request, { params }: Params) {
  const session = await requireMerchant();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const product = await prisma.product.findFirst({
    where: { id, merchantId: session.sub },
    include: { category: true },
  });
  if (!product) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ product });
}

export async function PATCH(req: Request, { params }: Params) {
  const session = await requireMerchant();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const existing = await prisma.product.findFirst({
    where: { id, merchantId: session.sub },
  });
  if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const body = await req.json().catch(() => null);
  const parsed = productUpsertSchema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid product data" }, { status: 400 });
  }

  const slug = parsed.data.slug;
  if (slug && slug !== existing.slug) {
    const clash = await prisma.product.findUnique({ where: { slug } });
    if (clash) return NextResponse.json({ error: "Slug already in use" }, { status: 409 });
  }

  const product = await prisma.product.update({
    where: { id },
    data: {
      ...parsed.data,
      categoryId: parsed.data.categoryId === undefined ? undefined : parsed.data.categoryId,
    },
  });

  return NextResponse.json({ product });
}

export async function DELETE(_req: Request, { params }: Params) {
  const session = await requireMerchant();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const existing = await prisma.product.findFirst({
    where: { id, merchantId: session.sub },
  });
  if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });

  await prisma.product.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
