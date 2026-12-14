import Image from "next/image";
import { Clock3, Pencil, Trash2 } from "lucide-react";
import type { Meal } from "@/lib/types";
import { cn, formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { Toggle } from "@/components/ui/Toggle";
import { withBasePath } from "@/lib/constants";

export function MealGridCard({
  meal,
  onToggle,
  onDelete,
}: {
  meal: Meal;
  onToggle: (meal: Meal) => void;
  onDelete: (meal: Meal) => void;
}) {
  const inactive = meal.status === "inactive";
  return (
    <article className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-forest/5 transition hover:shadow-lift">
      <div className="relative bg-cream-light">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={withBasePath(meal.image)}
            alt={meal.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 360px"
            className={cn("object-cover transition", inactive && "grayscale")}
          />
        </div>
        <span className="absolute left-3 top-3">
          {inactive ? <Badge tone="red">Paused</Badge> : <Badge tone="mint">Live</Badge>}
        </span>
        <span className="absolute right-3 top-3">
          <Badge tone="amber">{formatPrice(meal.price)}</Badge>
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-semibold leading-snug text-forest">{meal.name}</h3>
          <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-ink/50">
            <Clock3 className="h-3.5 w-3.5" aria-hidden /> {meal.durationMins}m
          </span>
        </div>
        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.1em] text-olive">{meal.categoryLabel}</p>
        <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-ink/60">{meal.description}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {meal.badges.map((b) => (
            <Badge key={b} tone="neutral">{b}</Badge>
          ))}
          {meal.isVeg && <Badge tone="mint">Veg</Badge>}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-cream-dark/70 pt-4">
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label={`Edit ${meal.name}`}
              onClick={() => onToggle(meal)}
              className="rounded-full p-2 text-ink/50 transition hover:bg-cream hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
            >
              <Pencil className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label={`Delete ${meal.name}`}
              onClick={() => onDelete(meal)}
              className="rounded-full p-2 text-ink/50 transition hover:bg-[#f7e3dc] hover:text-chilli focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chilli"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-ink/50">{inactive ? "Paused" : "Live"}</span>
            <Toggle checked={!inactive} onChange={() => onToggle(meal)} label={`${inactive ? "Activate" : "Pause"} ${meal.name}`} />
          </div>
        </div>
      </div>
    </article>
  );
}
