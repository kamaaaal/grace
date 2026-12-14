import { cn } from "@/lib/utils";

type Tone = "mint" | "amber" | "red" | "neutral" | "forest";

const tones: Record<Tone, string> = {
  mint: "bg-mint text-forest ring-forest/10",
  amber: "bg-[#f9ecd4] text-[#8a6a2f] ring-[#8a6a2f]/15",
  red: "bg-[#f7e3dc] text-chilli ring-chilli/15",
  neutral: "bg-cream-dark/70 text-olive ring-olive/10",
  forest: "bg-forest text-cream ring-forest",
};

export function Badge({
  tone = "neutral",
  className,
  children,
}: {
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] ring-1",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
