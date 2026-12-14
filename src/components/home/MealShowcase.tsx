"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight, Clock3, Users } from "lucide-react";
import type { Meal } from "@/lib/types";
import { cn, formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { withBasePath } from "@/lib/constants";

interface PanelRow {
  label: string;
  value: string;
}

function panelRows(meal: Meal): PanelRow[] {
  return [
    { label: "Serves", value: meal.category === "combo" ? "4 people" : "1–2 people" },
    { label: "Ready in", value: `${meal.durationMins} min` },
    { label: "Price", value: formatPrice(meal.price) },
  ];
}

export function MealShowcase({ meals }: { meals: Meal[] }) {
  const showcaseMeals = meals.filter((m) => ["kerala", "thai", "chicken"].includes(m.category)).slice(0, 4);
  const list = showcaseMeals.length >= 2 ? showcaseMeals : meals.slice(0, 4);
  const [index, setIndex] = useState(0);
  const thumbRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const meal = list[index] ?? list[0];

  const select = (next: number) => {
    const len = list.length;
    setIndex(((next % len) + len) % len);
  };

  const onThumbKeyDown = (e: React.KeyboardEvent, i: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const n = (i + 1) % list.length;
      setIndex(n);
      thumbRefs.current[n]?.focus();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const n = (i - 1 + list.length) % list.length;
      setIndex(n);
      thumbRefs.current[n]?.focus();
    }
  };

  if (!meal) return null;

  return (
    <section id="meals" className="relative mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24 lg:px-8" aria-label="Signature meals">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-olive">Signature plates</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-forest sm:text-4xl">
            Pick your meal
          </h2>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => select(index - 1)}
            aria-label="Previous meal"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-forest shadow-card ring-1 ring-forest/10 transition hover:bg-cream-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => select(index + 1)}
            aria-label="Next meal"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-forest text-cream shadow-card transition hover:bg-forest-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,4fr)_280px]">
        {/* circular plate */}
        <div key={meal.id} className="relative mx-auto aspect-square w-full max-w-[440px]">
          <div aria-hidden className="absolute -inset-6 rounded-full bg-sand/40" />
          <div aria-hidden className="absolute -right-4 -top-6 h-40 w-40 rounded-full bg-cream-dark/70" />
          <div className="relative h-full w-full overflow-hidden rounded-full shadow-lift ring-1 ring-forest/10">
            <Image
              src={withBasePath(meal.image)}
              alt={`${meal.name} — ${meal.categoryLabel}`}
              fill
              sizes="(max-width: 1024px) 80vw, 440px"
              className="object-cover"
              priority={index === 0}
            />
          </div>
        </div>

        {/* title block */}
        <div key={`${meal.id}-copy`} className="text-center lg:text-left">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-olive">{meal.categoryLabel}</p>
          <h3 className="mt-3 font-display text-4xl font-semibold uppercase leading-[1.02] tracking-tight text-forest sm:text-5xl">
            {meal.name}
          </h3>
          <p className="mx-auto mt-4 max-w-md leading-relaxed text-ink/65 lg:mx-0">{meal.description}</p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            {meal.badges.map((b) => (
              <span key={b} className="rounded-full bg-cream-dark px-3 py-1 text-xs font-semibold text-olive">
                {b}
              </span>
            ))}
            {meal.isVeg && (
              <span className="rounded-full bg-mint px-3 py-1 text-xs font-semibold text-forest">Vegetarian</span>
            )}
          </div>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <Button size="lg">
              Order — {formatPrice(meal.price)} <ArrowRight className="h-4 w-4" aria-hidden />
            </Button>
            <span className="inline-flex items-center gap-1.5 text-sm text-ink/60">
              <Clock3 className="h-4 w-4 text-forest" aria-hidden /> {meal.durationMins} min
            </span>
          </div>
        </div>

        {/* taupe detail panel */}
        <div className="mx-auto w-full max-w-sm rounded-3xl bg-taupe p-6 text-cream shadow-lift lg:mx-0" aria-label="Meal details">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-cream/60">Meal details</p>
          <dl className="mt-4 divide-y divide-cream/15">
            {panelRows(meal).map((row) => (
              <div key={row.label} className="flex items-center justify-between py-3.5">
                <dt className="text-sm text-cream/70">{row.label}</dt>
                <dd className="font-display text-lg font-semibold">{row.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-2 flex items-center gap-2 text-xs text-cream/60">
            <Users className="h-3.5 w-3.5" aria-hidden />
            {meal.ingredients.join(" · ")}
          </p>
        </div>
      </div>

      {/* thumbnail selector */}
      <div
        role="tablist"
        aria-label="Choose a meal"
        className="mt-12 flex gap-3 overflow-x-auto pb-2 sm:justify-center"
      >
        {list.map((m, i) => {
          const active = i === index;
          return (
            <button
              key={m.id}
              ref={(el) => {
                thumbRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              aria-selected={active}
              aria-label={m.name}
              tabIndex={active ? 0 : -1}
              onClick={() => setIndex(i)}
              onKeyDown={(e) => onThumbKeyDown(e, i)}
              className={cn(
                "group flex w-28 shrink-0 flex-col items-center gap-2 rounded-3xl px-3 pb-3 pt-4 transition-all",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest",
                active ? "bg-forest text-cream shadow-lift" : "bg-transparent text-ink/70 hover:bg-white/70",
              )}
            >
              <span className={cn("relative h-16 w-16 overflow-hidden rounded-full ring-2 transition", active ? "ring-cream" : "ring-transparent group-hover:ring-sand")}>
                <Image src={withBasePath(m.image)} alt="" fill sizes="64px" className="object-cover" />
              </span>
              <span className="text-center text-xs font-semibold leading-tight">{m.categoryLabel.replace(" Meal", "")}</span>
              <span className={cn("text-[11px]", active ? "text-cream/70" : "text-ink/45")}>{formatPrice(m.price)}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
