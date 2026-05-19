"use client";

import { OrderStatus } from "@prisma/client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export function MerchantOrderActions({
  orderId,
  currentStatus,
}: {
  orderId: string;
  currentStatus: OrderStatus;
}) {
  const router = useRouter();
  const [status, setStatus] = useState<OrderStatus>(currentStatus);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setStatus(currentStatus);
  }, [currentStatus]);

  async function save() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/merchant/orders/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(typeof data.error === "string" ? data.error : "Update failed");
        return;
      }
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col items-end gap-2">
      <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
        Update status
        <select
          className="rounded-lg border border-slate-300 px-2 py-1 text-sm font-medium normal-case text-slate-900"
          value={status}
          onChange={(e) => setStatus(e.target.value as OrderStatus)}
        >
          {Object.values(OrderStatus).map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </label>
      <button
        type="button"
        disabled={loading || status === currentStatus}
        onClick={save}
        className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 disabled:bg-slate-400"
      >
        {loading ? "Saving…" : "Save"}
      </button>
      {error ? <p className="max-w-xs text-right text-xs text-rose-700">{error}</p> : null}
    </div>
  );
}
