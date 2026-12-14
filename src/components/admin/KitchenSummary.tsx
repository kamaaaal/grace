import type { Order, OrderStatus } from "@/lib/types";
import { formatPrice } from "@/lib/utils";

const ROWS: { status: OrderStatus; label: string; dot: string }[] = [
  { status: "pending", label: "Pending", dot: "bg-[#c98a2d]" },
  { status: "preparing", label: "Preparing", dot: "bg-forest" },
  { status: "ready", label: "Ready to serve", dot: "bg-chilli" },
  { status: "done", label: "Completed", dot: "bg-ink/30" },
];

export function KitchenSummary({ orders }: { orders: Order[] }) {
  const count = (s: OrderStatus) => orders.filter((o) => o.status === s).length;
  const revenue = orders.filter((o) => o.status === "done").reduce((sum, o) => sum + o.total, 0);
  const inKitchen = orders.filter((o) => o.status !== "done").length;

  return (
    <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-forest/5">
      <h2 className="font-display text-lg font-semibold text-forest">Kitchen summary</h2>
      <ul className="mt-4 divide-y divide-cream-dark/70">
        {ROWS.map((row) => (
          <li key={row.status} className="flex items-center justify-between py-3 text-sm">
            <span className="flex items-center gap-2 text-ink/70">
              <span className={`h-2.5 w-2.5 rounded-full ${row.dot}`} aria-hidden />
              {row.label}
            </span>
            <span className="font-bold tabular-nums text-forest">{count(row.status)}</span>
          </li>
        ))}
      </ul>
      <dl className="mt-4 space-y-3 border-t border-cream-dark/70 pt-4 text-sm">
        <div className="flex items-center justify-between">
          <dt className="text-ink/60">In the kitchen now</dt>
          <dd className="font-bold text-forest">{inKitchen} orders</dd>
        </div>
        <div className="flex items-center justify-between">
          <dt className="text-ink/60">Completed revenue</dt>
          <dd className="font-display text-lg font-semibold text-forest">{formatPrice(revenue)}</dd>
        </div>
      </dl>
    </div>
  );
}
