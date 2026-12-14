"use client";

import { useState } from "react";
import { Upload, X } from "lucide-react";
import { CATEGORY_LABELS, type MealCategory } from "@/lib/types";
import { Field, Input, Select, Textarea } from "@/components/ui/fields";
import { Toggle } from "@/components/ui/Toggle";
import { withBasePath } from "@/lib/constants";

export interface MealDraft {
  name: string;
  category: MealCategory;
  price: string;
  durationMins: string;
  description: string;
  isVeg: boolean;
  tags: string;
  image: string;
}

export const emptyDraft: MealDraft = {
  name: "",
  category: "kerala",
  price: "",
  durationMins: "30",
  description: "",
  isVeg: false,
  tags: "",
  image: "/images/meal-kerala-thali-a.jpg",
};

const FALLBACK_IMAGES = [
  "/images/meal-kerala-thali-a.jpg",
  "/images/meal-thali-b.jpg",
  "/images/meal-thali-c.jpg",
  "/images/meal-thali-d.jpg",
  "/images/meal-thali-e.jpg",
  "/images/admin-curry-bowl.jpg",
  "/images/admin-fish-fry.jpg",
];

export function validateDraft(draft: MealDraft): Partial<Record<keyof MealDraft, string>> {
  const errors: Partial<Record<keyof MealDraft, string>> = {};
  if (!draft.name.trim()) errors.name = "Give the meal a name.";
  const price = Number(draft.price);
  if (!draft.price.trim() || Number.isNaN(price) || price <= 0) errors.price = "Enter a price above $0.";
  const dur = Number(draft.durationMins);
  if (!draft.durationMins.trim() || Number.isNaN(dur) || dur <= 0) errors.durationMins = "Enter prep time in minutes.";
  if (draft.description.trim().length < 10) errors.description = "Add a short description (10+ characters).";
  return errors;
}

export function draftToMealInput(draft: MealDraft) {
  return {
    name: draft.name.trim(),
    category: draft.category,
    categoryLabel: CATEGORY_LABELS[draft.category],
    price: Number(draft.price),
    durationMins: Number(draft.durationMins),
    description: draft.description.trim(),
    image: draft.image,
    badges: draft.isVeg ? ["Vegetarian"] : [],
    status: "active" as const,
    isVeg: draft.isVeg,
    tags: draft.tags.split(",").map((t) => t.trim()).filter(Boolean),
    ingredients: draft.tags.split(",").map((t) => t.trim()).filter(Boolean),
  };
}

export function MealForm({
  draft,
  onChange,
  errors,
}: {
  draft: MealDraft;
  onChange: (next: MealDraft) => void;
  errors: Partial<Record<keyof MealDraft, string>>;
}) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const set = <K extends keyof MealDraft>(key: K, value: MealDraft[K]) =>
    onChange({ ...draft, [key]: value });

  const onFile = (file: File | undefined) => {
    if (!file) return;
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    set("image", url);
  };

  return (
    <form
      className="space-y-5"
      noValidate
      onSubmit={(e) => e.preventDefault()}
      aria-label="New meal details"
    >
      <Field label="Meal name" htmlFor="meal-name" error={errors.name} hint="e.g. Kerala Traditional Thali">
        <Input
          id="meal-name"
          value={draft.name}
          onChange={(e) => set("name", e.target.value)}
          placeholder="Kerala Traditional Thali"
          autoComplete="off"
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Category" htmlFor="meal-category">
          <div className="relative">
            <Select id="meal-category" value={draft.category} onChange={(e) => set("category", e.target.value as MealCategory)}>
              {Object.entries(CATEGORY_LABELS).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </Select>
          </div>
        </Field>
        <Field label="Price (USD)" htmlFor="meal-price" error={errors.price}>
          <Input id="meal-price" type="number" min="0" step="0.01" inputMode="decimal" value={draft.price} onChange={(e) => set("price", e.target.value)} placeholder="14.99" />
        </Field>
      </div>

      <Field label="Description" htmlFor="meal-description" error={errors.description} hint="What makes this plate special? Shown on the menu card.">
        <Textarea id="meal-description" value={draft.description} onChange={(e) => set("description", e.target.value)} placeholder="Matta rice with sambar, thoran, avial, pappadam…" />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Prep time (minutes)" htmlFor="meal-duration" error={errors.durationMins}>
          <Input id="meal-duration" type="number" min="1" step="5" value={draft.durationMins} onChange={(e) => set("durationMins", e.target.value)} />
        </Field>
        <Field label="Tags / ingredients" htmlFor="meal-tags" hint="Comma-separated">
          <Input id="meal-tags" value={draft.tags} onChange={(e) => set("tags", e.target.value)} placeholder="sambar, pappadam, thoran" autoComplete="off" />
        </Field>
      </div>

      <div className="flex items-center justify-between rounded-2xl bg-cream px-4 py-3.5 ring-1 ring-forest/10">
        <span>
          <span className="block text-sm font-semibold text-forest">Vegetarian friendly</span>
          <span className="block text-xs text-ink/55">Shows a veg badge on the menu card.</span>
        </span>
        <Toggle checked={draft.isVeg} onChange={(v) => set("isVeg", v)} label="Vegetarian friendly" />
      </div>

      <Field label="Meal photo" htmlFor="meal-image" hint="Upload your own, or pick a stock plate below.">
        <div className="flex flex-wrap items-center gap-3">
          <label
            htmlFor="meal-image"
            className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-forest px-5 text-sm font-semibold text-cream shadow-card transition hover:bg-forest-deep focus-within:ring-2 focus-within:ring-forest focus-within:ring-offset-2"
          >
            <Upload className="h-4 w-4" aria-hidden /> Upload photo
          </label>
          <input id="meal-image" type="file" accept="image/*" className="sr-only" onChange={(e) => onFile(e.target.files?.[0])} />
          {previewUrl && (
            <button
              type="button"
              onClick={() => { URL.revokeObjectURL(previewUrl); setPreviewUrl(null); set("image", `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${FALLBACK_IMAGES[0]}`); }}
              className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-chilli ring-1 ring-chilli/20 hover:bg-[#f7e3dc]"
            >
              <X className="h-3.5 w-3.5" aria-hidden /> Remove upload
            </button>
          )}
        </div>
        <div className="mt-3 flex flex-wrap gap-2" aria-label="Choose a stock photo">
          {FALLBACK_IMAGES.map((src) => (
            <button
              key={src}
              type="button"
              onClick={() => set("image", src)}
              aria-pressed={draft.image === src}
              aria-label={`Use photo ${src.split("/").pop()?.replace(".jpg", "").replaceAll("-", " ")}`}
              className={`h-14 w-20 overflow-hidden rounded-xl ring-2 transition focus-visible:outline-none focus-visible:ring-forest ${draft.image === src ? "ring-forest" : "ring-transparent hover:ring-sand"}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- tiny stock picker thumbs */}
              <img src={withBasePath(src)} alt="" className="h-full w-full object-cover" loading="lazy" />
            </button>
          ))}
        </div>
      </Field>
    </form>
  );
}
