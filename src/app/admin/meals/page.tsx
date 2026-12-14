"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronDown, Plus, Search } from "lucide-react";
import { useAdmin } from "@/lib/admin-store";
import { ROUTES } from "@/lib/constants";
import type { Meal } from "@/lib/types";
import { mockStats } from "@/lib/data/mock";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { StatCard } from "@/components/admin/StatCard";
import { MealGridCard } from "@/components/admin/MealGridCard";
import { Button } from "@/components/ui/Button";
import { FilterPills, type PillOption } from "@/components/ui/FilterPills";
import { Input, Select } from "@/components/ui/fields";
import { Modal } from "@/components/ui/Modal";

type StatusFilter = "all" | "active" | "inactive";
type SortKey = "name" | "price-asc" | "price-desc" | "duration";

export default function MealManagementPage() {
  const { meals, orders, loading, toggleMealStatus, removeMeal } = useAdmin();
  const [filter, setFilter] = useState<StatusFilter>("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("name");
  const [pendingDelete, setPendingDelete] = useState<Meal | null>(null);

  const stats = useMemo(() => {
    const live = meals.filter((m) => m.status === "active").length;
    const revenue = orders.reduce((s, o) => s + o.total, 0);
    return mockStats.map((s) => {
      if (s.icon === "meals") return { ...s, value: meals.length, delta: `${live} live now` };
      if (s.icon === "active") return { ...s, value: live, delta: meals.length ? `${Math.round((live / meals.length) * 100)}% live` : "—" };
      if (s.icon === "orders") return { ...s, value: orders.length, delta: `${orders.filter((o) => o.status !== "done").length} in kitchen` };
      if (s.icon === "revenue") return { ...s, value: Math.round(revenue) };
      return s;
    });
  }, [meals, orders]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = meals.filter((m) => {
      if (filter !== "all" && m.status !== filter) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q) ||
        m.categoryLabel.toLowerCase().includes(q)
      );
    });
    const sorted = [...filtered];
    switch (sort) {
      case "price-asc": sorted.sort((a, b) => a.price - b.price); break;
      case "price-desc": sorted.sort((a, b) => b.price - a.price); break;
      case "duration": sorted.sort((a, b) => a.durationMins - b.durationMins); break;
      default: sorted.sort((a, b) => a.name.localeCompare(b.name));
    }
    return sorted;
  }, [meals, filter, query, sort]);

  const filterOptions: PillOption<StatusFilter>[] = [
    { value: "all", label: "All Meals", count: meals.length },
    { value: "active", label: "Live", count: meals.filter((m) => m.status === "active").length },
    { value: "inactive", label: "Paused", count: meals.filter((m) => m.status === "inactive").length },
  ];

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <AdminPageHeader
        title="Meal Management"
        subtitle="Create, price and pause the meals on the menu."
        action={
          <Link href={ROUTES.addMeal}>
            <Button>
              <Plus className="h-4 w-4" aria-hidden /> Add Meal
            </Button>
          </Link>
        }
      />

      <section className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Kitchen stats">
        {stats.map((s) => (
          <StatCard key={s.label} stat={s} />
        ))}
      </section>

      <section className="mt-8" aria-label="Meals">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <FilterPills options={filterOptions} value={filter} onChange={setFilter} ariaLabel="Filter meals by status" />
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" aria-hidden />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search meals…"
                aria-label="Search meals"
                className="w-52 pl-9"
              />
            </div>
            <div className="relative">
              <Select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                aria-label="Sort meals"
                className="w-44"
              >
                <option value="name">Sort: Name A–Z</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="duration">Fastest First</option>
              </Select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" aria-hidden />
            </div>
          </div>
        </div>

        {loading ? (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3" aria-busy="true">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-72 animate-pulse rounded-3xl bg-white/70" />
            ))}
          </div>
        ) : visible.length === 0 ? (
          <div className="mt-6 rounded-3xl bg-white px-6 py-16 text-center shadow-card">
            <p className="font-display text-xl font-semibold text-forest">No meals found</p>
            <p className="mx-auto mt-2 max-w-sm text-sm text-ink/60">
              Try a different search, or add a new meal to get started.
            </p>
            <Link href={ROUTES.addMeal} className="mt-5 inline-block">
              <Button>
                <Plus className="h-4 w-4" aria-hidden /> Add Meal
              </Button>
            </Link>
          </div>
        ) : (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {visible.map((meal) => (
              <MealGridCard
                key={meal.id}
                meal={meal}
                onToggle={(m) => void toggleMealStatus(m)}
                onDelete={(m) => setPendingDelete(m)}
              />
            ))}
          </div>
        )}
      </section>

      <Modal
        open={pendingDelete !== null}
        onClose={() => setPendingDelete(null)}
        title="Delete this meal?"
        description={
          pendingDelete
            ? `“${pendingDelete.name}” will be removed from the menu permanently. This cannot be undone.`
            : undefined
        }
        footer={
          <>
            <Button variant="secondary" onClick={() => setPendingDelete(null)}>Cancel</Button>
            <Button
              variant="danger"
              onClick={() => {
                if (pendingDelete) void removeMeal(pendingDelete.id);
                setPendingDelete(null);
              }}
            >
              Delete Meal
            </Button>
          </>
        }
      />
    </main>
  );
}
