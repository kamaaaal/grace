"use client";

import { useMemo, useState } from "react";
import { useAdmin } from "@/lib/admin-store";
import type { OrderStatus } from "@/lib/types";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { OrderCard } from "@/components/admin/OrderCard";
import { KitchenSummary } from "@/components/admin/KitchenSummary";
import { FilterPills, type PillOption } from "@/components/ui/FilterPills";

type OrderFilter = "all" | OrderStatus;

export default function KitchenPage() {
  const { orders, loading, advanceOrder } = useAdmin();
  const [filter, setFilter] = useState<OrderFilter>("all");

  const visible = useMemo(
    () => (filter === "all" ? orders : orders.filter((o) => o.status === filter)),
    [orders, filter],
  );

  const options: PillOption<OrderFilter>[] = [
    { value: "all", label: "All Orders", count: orders.length },
    { value: "pending", label: "Pending", count: orders.filter((o) => o.status === "pending").length },
    { value: "preparing", label: "Preparing", count: orders.filter((o) => o.status === "preparing").length },
    { value: "ready", label: "Ready", count: orders.filter((o) => o.status === "ready").length },
    { value: "done", label: "Done", count: orders.filter((o) => o.status === "done").length },
  ];

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <AdminPageHeader
        title="Kitchen"
        subtitle="Work orders from pending to done — tap the action on each card."
      />

      <div className="mt-7 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <section aria-label="Orders">
          <FilterPills options={options} value={filter} onChange={setFilter} ariaLabel="Filter orders by status" />
          {loading ? (
            <div className="mt-5 space-y-4" aria-busy="true">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="h-36 animate-pulse rounded-3xl bg-white/70" />
              ))}
            </div>
          ) : visible.length === 0 ? (
            <div className="mt-5 rounded-3xl bg-white px-6 py-16 text-center shadow-card">
              <p className="font-display text-xl font-semibold text-forest">Nothing here yet</p>
              <p className="mx-auto mt-2 max-w-sm text-sm text-ink/60">
                No orders in this state right now. New orders will appear here as they come in.
              </p>
            </div>
          ) : (
            <div className="mt-5 space-y-4">
              {visible.map((order) => (
                <OrderCard key={order.id} order={order} onAdvance={(id) => void advanceOrder(id)} />
              ))}
            </div>
          )}
        </section>

        <aside className="lg:sticky lg:top-6" aria-label="Kitchen summary">
          <KitchenSummary orders={orders} />
        </aside>
      </div>
    </main>
  );
}
