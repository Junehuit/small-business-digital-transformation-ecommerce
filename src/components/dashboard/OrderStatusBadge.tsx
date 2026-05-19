import { OrderStatus } from "@prisma/client";

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  const map: Record<OrderStatus, string> = {
    [OrderStatus.PENDING]: "bg-amber-50 text-amber-900 ring-amber-200",
    [OrderStatus.PAID]: "bg-emerald-50 text-emerald-900 ring-emerald-200",
    [OrderStatus.FULFILLED]: "bg-slate-50 text-slate-900 ring-slate-200",
    [OrderStatus.CANCELLED]: "bg-rose-50 text-rose-900 ring-rose-200",
  };
  return (
    <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ring-1 ${map[status]}`}>
      {status}
    </span>
  );
}
