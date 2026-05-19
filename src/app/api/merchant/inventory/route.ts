import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth/session";

export async function GET() {
  const session = await getSession();
  if (!session || (session.role !== "MERCHANT" && session.role !== "ADMIN")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const products = await prisma.product.findMany({
    where: { merchantId: session.sub },
    include: { category: true },
    orderBy: { updatedAt: "desc" },
  });

  return NextResponse.json({ products });
}
