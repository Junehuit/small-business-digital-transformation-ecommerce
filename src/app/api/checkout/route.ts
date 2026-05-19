import { NextResponse } from "next/server";
import { OrderStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth/session";
import { checkoutSchema } from "@/lib/validation";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = checkoutSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid checkout data" }, { status: 400 });
  }

  const session = await getSession();
  const data = parsed.data;

  if (!session) {
    if (!data.guestEmail || !data.guestName) {
      return NextResponse.json(
        { error: "Guest checkout requires name and email, or sign in." },
        { status: 400 },
      );
    }
  }

  const productIds = [...new Set(data.items.map((i) => i.productId))];
  const products = await prisma.product.findMany({
    where: { id: { in: productIds }, published: true },
  });

  if (products.length !== productIds.length) {
    return NextResponse.json({ error: "One or more products are unavailable." }, { status: 400 });
  }

  const byId = new Map(products.map((p) => [p.id, p]));
  let totalCents = 0;

  for (const line of data.items) {
    const p = byId.get(line.productId);
    if (!p) continue;
    if (p.stock < line.quantity) {
      return NextResponse.json(
        { error: `Not enough stock for "${p.name}" (${p.stock} left).` },
        { status: 409 },
      );
    }
    totalCents += p.priceCents * line.quantity;
  }

  const order = await prisma.$transaction(async (tx) => {
    const created = await tx.order.create({
      data: {
        userId: session?.sub,
        guestEmail: session ? undefined : data.guestEmail,
        guestName: session ? undefined : data.guestName,
        status: OrderStatus.PAID,
        totalCents,
        shippingLine1: data.shippingLine1,
        shippingCity: data.shippingCity,
        shippingPostal: data.shippingPostal,
        shippingCountry: data.shippingCountry,
        notes: data.notes ?? "",
        items: {
          create: data.items.map((line) => {
            const p = byId.get(line.productId)!;
            return {
              productId: p.id,
              quantity: line.quantity,
              unitPriceCents: p.priceCents,
            };
          }),
        },
      },
    });

    for (const line of data.items) {
      await tx.product.update({
        where: { id: line.productId },
        data: { stock: { decrement: line.quantity } },
      });
    }

    return created;
  });

  return NextResponse.json({ orderId: order.id });
}
