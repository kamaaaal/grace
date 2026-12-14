import { Clock3, StickyNote } from "lucide-react";
import { ORDER_ACTIONS, type Order, type OrderStatus } from "@/lib/types";
import { cn, formatPrice, formatTime } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

const STATUS_META: Record<OrderStatus, { label: string; dot: string; badge: string }> = {
  pending: { label: "Pending", dot: "bg-[#c98a2d]", badge: "bg-[#f9ecd4] text-[#8a6a2f]" },
  preparing: { label: "Preparing", dot: "bg-forest", badge: "bg-mint text-forest" },
  ready: { label: "Ready", dot: "bg-chilli", badge: "bg-[#f7e3dc] text-chilli" },
  done: { label: "Done", dot: "bg-ink/30", badge: "bg-cream-dark text-olive" },
};

export function OrderCard({
  order,
  onAdvance,
}: {
  order: Order;
  onAdvance: (id: string) => void;
}) {
  const meta = STATUS_META[order.status];
  const action = ORDER_ACTIONS[order.status];
  return (
    <article className="rounded-3xl bg-white p-5 shadow-card ring-1 ring-forest/5 transition hover:shadow-lift">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-2 text-sm">
          <span className={cn("h-2.5 w-2.5 rounded-full", meta.dot)} aria-hidden />
          <span className="font-bold text-forest">#{order.id.replace("ord-", "")}</span>
          <span className="text-ink/60">{order.label}</span>
        </p>
        <p className="flex items-center gap-2">
          <span className={cn("rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em]", meta.badge)}>
            {meta.label}
          </span>
          <span className="inline-flex items-center gap-1 text-xs text-ink/50">
            <Clock3 className="h-3.5 w-3.5" aria-hidden /> {formatTime(order.placedAt)}
          </span>
        </p>
      </div>

      <ul className="mt-4 space-y-1.5 text-sm">
        {order.items.map((item, i) => (
          <li key={`${item.name}-${i}`} className="flex items-center justify-between gap-3">
            <span className="text-ink/75">
              <span className="font-semibold text-forest">×{item.qty}</span> {item.name}
            </span>
            <span className="tabular-nums text-ink/60">{formatPrice(item.price * item.qty)}</span>
          </li>
        ))}
      </ul>

      {order.note && (
        <p className="mt-3 flex items-start gap-1.5 rounded-xl bg-cream px-3 py-2 text-xs text-ink/65">
          <StickyNote className="mt-0.5 h-3.5 w-3.5 shrink-0 text-olive" aria-hidden /> {order.note}
        </p>
      )}

      <div className="mt-4 flex items-center justify-between border-t border-cream-dark/70 pt-4">
        <p className="text-sm text-ink/60">
          Total <span className="font-display text-lg font-semibold text-forest">{formatPrice(order.total)}</span>
        </p>
        {action ? (
          <Button
            size="sm"
            variant={order.status === "ready" ? "taupe" : "primary"}
            onClick={() => onAdvance(order.id)}
            aria-label={`${action} for order ${order.id}`}
          >
            {action}
          </Button>
        ) : (
          <span className="text-xs font-semibold uppercase tracking-[0.1em] text-ink/40">Completed</span>
        )}
      </div>
    </article>
  );
}
