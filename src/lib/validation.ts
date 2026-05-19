import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  name: z.string().min(2),
  role: z.enum(["CUSTOMER", "MERCHANT"]).default("CUSTOMER"),
});

export const checkoutSchema = z.object({
  items: z
    .array(
      z.object({
        productId: z.string().min(1),
        quantity: z.number().int().positive(),
      }),
    )
    .min(1),
  guestEmail: z.string().email().optional(),
  guestName: z.string().min(2).optional(),
  shippingLine1: z.string().min(3),
  shippingCity: z.string().min(2),
  shippingPostal: z.string().min(2),
  shippingCountry: z.string().min(2),
  notes: z.string().max(500).optional(),
});

export const productUpsertSchema = z.object({
  name: z.string().min(2),
  slug: z
    .string()
    .min(2)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers, and hyphens"),
  description: z.string().max(8000).optional(),
  priceCents: z.number().int().positive(),
  stock: z.number().int().min(0),
  published: z.boolean(),
  categoryId: z.string().nullable().optional(),
  imageUrl: z.string().url().optional().or(z.literal("")),
});
