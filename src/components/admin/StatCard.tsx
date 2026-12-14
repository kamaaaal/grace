import { CircleDollarSign, Flame, ShoppingBag, UtensilsCrossed } from "lucide-react";
import type { Stat } from "@/lib/types";
import { cn } from "@/lib/utils";

const ICONS = {
  meals: UtensilsCrossed,
  active: Flame,
  orders: ShoppingBag,
  revenue: CircleDollarSign,
} as const;

export function StatCard({ stat }: { stat: Stat }) {
  const Icon = ICONS[stat.icon];
  const isRevenue = stat.icon === "revenue";
  return (
    <div className="rounded-3xl bg-white p-5 shadow-card ring-1 ring-forest/5 transition hover:shadow-lift">
      <div className="flex items-center justify-between">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-olive">{stat.label}</p>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-cream text-forest">
          <Icon className="h-4 w-4" aria-hidden />
        </span>
      </div>
      <p className="mt-3 font-display text-3xl font-semibold text-forest">
        {isRevenue ? `$${stat.value}` : stat.value}
      </p>
      {stat.delta && <p className={cn("mt-1 text-xs font-medium", stat.delta.startsWith("+") ? "text-forest" : "text-ink/50")}>{stat.delta}</p>}
    </div>
  );
}
