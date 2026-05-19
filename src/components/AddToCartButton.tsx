"use client";

import { useState } from "react";
import { useCart } from "@/components/cart/CartProvider";

type Props = {
  disabled?: boolean;
  product: {
    productId: string;
    slug: string;
    name: string;
    priceCents: number;
    imageUrl?: string;
  };
};

export function AddToCartButton({ disabled, product }: Props) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => {
        addItem({ ...product, quantity: 1 });
        setAdded(true);
        window.setTimeout(() => setAdded(false), 1500);
      }}
      className="mt-5 w-full rounded-xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-slate-300"
    >
      {disabled ? "Unavailable" : added ? "Added to cart" : "Add to cart"}
    </button>
  );
}
