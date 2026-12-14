import Image from "next/image";
import { Clock3 } from "lucide-react";
import { CATEGORY_LABELS } from "@/lib/types";
import { cn, formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import type { MealDraft } from "@/components/admin/MealForm";
import { withBasePath } from "@/lib/constants";

export function LivePreviewCard({ draft }: { draft: MealDraft }) {
  const price = Number(draft.price);
  const duration = Number(draft.durationMins);
  const name = draft.name.trim() || "Your meal name";
  const description = draft.description.trim() || "Your description will appear here as you type…";
  const isBlob = draft.image.startsWith("blob:");
  return (
    <div>
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-olive">Live preview</p>
      <article className="overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-forest/5" aria-label="Menu card preview">
        <div className="relative bg-cream-light">
          <div className="relative aspect-[4/3] overflow-hidden">
            {isBlob ? (
              // eslint-disable-next-line @next/next/no-img-element -- local blob preview
              <img src={withBasePath(draft.image)} alt="" className="h-full w-full object-cover" />
            ) : (
              <Image src={withBasePath(draft.image)} alt="" fill sizes="360px" className="object-cover" />
            )}
          </div>
          <span className="absolute left-3 top-3"><Badge tone="mint">Live</Badge></span>
          <span className="absolute right-3 top-3">
            <Badge tone="amber">{Number.isNaN(price) || draft.price === "" ? "—" : formatPrice(price)}</Badge>
          </span>
        </div>
        <div className="p-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className={cn("font-display text-lg font-semibold leading-snug text-forest", !draft.name.trim() && "text-ink/40 italic")}>
              {name}
            </h3>
            <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-ink/50">
              <Clock3 className="h-3.5 w-3.5" aria-hidden />
              {draft.durationMins && !Number.isNaN(duration) ? `${duration}m` : "—"}
            </span>
          </div>
          <p className="mt-1 text-xs font-semibold uppercase tracking-[0.1em] text-olive">{CATEGORY_LABELS[draft.category]}</p>
          <p className={cn("mt-2.5 line-clamp-2 text-sm leading-relaxed text-ink/60", !draft.description.trim() && "italic text-ink/40")}>
            {description}
          </p>
          {draft.isVeg && (
            <div className="mt-4"><Badge tone="mint">Vegetarian</Badge></div>
          )}
        </div>
      </article>
      <p className="mt-3 text-xs text-ink/50">This is exactly how the meal will look in Meal Management.</p>
    </div>
  );
}
