"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";

type Category = { id: string; name: string; slug: string };

type ProductPayload = {
  id: string;
  name: string;
  slug: string;
  description: string;
  priceCents: number;
  stock: number;
  published: boolean;
  categoryId: string | null;
  imageUrl: string;
};

export function ProductEditorForm({
  categories,
  mode,
  product,
}: {
  categories: Category[];
  mode: "create" | "edit";
  product?: ProductPayload;
}) {
  const router = useRouter();
  const initial = useMemo(
    () =>
      product ?? {
        id: "",
        name: "",
        slug: "",
        description: "",
        priceCents: 999,
        stock: 10,
        published: false,
        categoryId: categories[0]?.id ?? null,
        imageUrl: "",
      },
    [product, categories],
  );

  const [name, setName] = useState(initial.name);
  const [slug, setSlug] = useState(initial.slug);
  const [description, setDescription] = useState(initial.description);
  const [price, setPrice] = useState(String(initial.priceCents / 100));
  const [stock, setStock] = useState(String(initial.stock));
  const [published, setPublished] = useState(initial.published);
  const [categoryId, setCategoryId] = useState<string>(initial.categoryId ?? "");
  const [imageUrl, setImageUrl] = useState(initial.imageUrl);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const dollars = Number(price);
      if (!Number.isFinite(dollars) || dollars <= 0) {
        setError("Enter a valid price.");
        return;
      }
      const priceCents = Math.round(dollars * 100);
      const stockNum = Number(stock);
      if (!Number.isFinite(stockNum) || stockNum < 0 || !Number.isInteger(stockNum)) {
        setError("Stock must be a whole number ≥ 0.");
        return;
      }

      const payload = {
        name,
        slug,
        description,
        priceCents,
        stock: stockNum,
        published,
        categoryId: categoryId || null,
        imageUrl,
      };

      if (mode === "create") {
        const res = await fetch("/api/merchant/products", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          setError(typeof data.error === "string" ? data.error : "Could not create product");
          return;
        }
        router.push("/dashboard/products");
        router.refresh();
        return;
      }

      const res = await fetch(`/api/products/${initial.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(typeof data.error === "string" ? data.error : "Could not update product");
        return;
      }
      router.push("/dashboard/products");
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  async function onDelete() {
    if (mode !== "edit") return;
    if (!window.confirm("Delete this product? This cannot be undone.")) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/products/${initial.id}`, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(typeof data.error === "string" ? data.error : "Delete failed");
        return;
      }
      router.push("/dashboard/products");
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="max-w-2xl space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <label className="block text-sm">
        <span className="text-slate-600">Name</span>
        <input
          required
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>

      <label className="block text-sm">
        <span className="text-slate-600">Slug</span>
        <input
          required
          pattern="^[a-z0-9]+(?:-[a-z0-9]+)*$"
          title="Lowercase letters, numbers, single hyphens"
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm"
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
        />
      </label>

      <label className="block text-sm">
        <span className="text-slate-600">Description</span>
        <textarea
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          rows={5}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </label>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="text-slate-600">Price (USD)</span>
          <input
            required
            inputMode="decimal"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </label>
        <label className="block text-sm">
          <span className="text-slate-600">Stock</span>
          <input
            required
            inputMode="numeric"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
          />
        </label>
      </div>

      <label className="block text-sm">
        <span className="text-slate-600">Category</span>
        <select
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
        >
          <option value="">Uncategorized</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </label>

      <label className="block text-sm">
        <span className="text-slate-600">Image URL (https)</span>
        <input
          type="url"
          placeholder="https://images.unsplash.com/..."
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
        />
      </label>

      <label className="flex items-center gap-2 text-sm font-medium text-slate-800">
        <input type="checkbox" checked={published} onChange={(e) => setPublished(e.target.checked)} />
        Published on storefront
      </label>

      {error ? (
        <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-900">
          {error}
        </div>
      ) : null}

      <div className="flex flex-wrap gap-3 pt-2">
        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 disabled:bg-slate-400"
        >
          {loading ? "Saving…" : mode === "create" ? "Create product" : "Save changes"}
        </button>
        {mode === "edit" ? (
          <button
            type="button"
            disabled={loading}
            onClick={onDelete}
            className="rounded-xl border border-rose-200 px-4 py-2 text-sm font-semibold text-rose-800 hover:bg-rose-50 disabled:opacity-50"
          >
            Delete
          </button>
        ) : null}
      </div>
    </form>
  );
}
