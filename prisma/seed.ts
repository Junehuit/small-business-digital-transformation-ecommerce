import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("demo123456", 12);

  const merchant = await prisma.user.upsert({
    where: { email: "merchant@demo.local" },
    update: {},
    create: {
      email: "merchant@demo.local",
      passwordHash,
      name: "Bayo Artisan Goods",
      role: Role.MERCHANT,
    },
  });

  const customer = await prisma.user.upsert({
    where: { email: "customer@demo.local" },
    update: {},
    create: {
      email: "customer@demo.local",
      passwordHash,
      name: "Jamie Customer",
      role: Role.CUSTOMER,
    },
  });

  const cats = await Promise.all([
    prisma.category.upsert({
      where: { slug: "pantry" },
      update: {},
      create: { name: "Pantry", slug: "pantry" },
    }),
    prisma.category.upsert({
      where: { slug: "home" },
      update: {},
      create: { name: "Home & Studio", slug: "home" },
    }),
    prisma.category.upsert({
      where: { slug: "services" },
      update: {},
      create: { name: "Bookings & Deposits", slug: "services" },
    }),
  ]);

  const [pantry, home] = cats;

  const products = [
    {
      name: "Small-batch roasted coffee — 12oz",
      slug: "small-batch-coffee-12oz",
      description:
        "City roast with caramel notes. Ships whole bean or ground—leave a note at checkout.",
      priceCents: 1899,
      stock: 120,
      published: true,
      categoryId: pantry.id,
      imageUrl:
        "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80",
    },
    {
      name: "Heritage spice trio gift box",
      slug: "heritage-spice-trio",
      description:
        "Three tins curated for weeknight cooking: savory blend, citrus peel salt, and chili crunch.",
      priceCents: 3499,
      stock: 45,
      published: true,
      categoryId: pantry.id,
      imageUrl:
        "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800&q=80",
    },
    {
      name: "Hand-thrown ceramic pour-over set",
      slug: "ceramic-pour-over-set",
      description:
        "Dishwasher-safe stoneware. Includes dripper and carafe; fits standard filters.",
      priceCents: 6899,
      stock: 18,
      published: true,
      categoryId: home.id,
      imageUrl:
        "https://images.unsplash.com/photo-1578749556568-bc2b40e68a61?w=800&q=80",
    },
    {
      name: "Private consultation — 60 minutes",
      slug: "consultation-60",
      description:
        "Strategy session for inventory, pricing, or storefront improvements. Digital delivery.",
      priceCents: 15000,
      stock: 999,
      published: true,
      categoryId: cats[2].id,
      imageUrl:
        "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80",
    },
  ];

  for (const p of products) {
    await prisma.product.upsert({
      where: { slug: p.slug },
      update: {
        name: p.name,
        description: p.description,
        priceCents: p.priceCents,
        stock: p.stock,
        published: p.published,
        categoryId: p.categoryId,
        imageUrl: p.imageUrl,
        merchantId: merchant.id,
      },
      create: {
        ...p,
        merchantId: merchant.id,
      },
    });
  }

  console.log("Seed complete:", {
    merchant: merchant.email,
    customer: customer.email,
    demoPassword: "demo123456",
  });
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
