"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { useAdmin } from "@/lib/admin-store";
import { ROUTES } from "@/lib/constants";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { MealForm, draftToMealInput, emptyDraft, validateDraft, type MealDraft } from "@/components/admin/MealForm";
import { LivePreviewCard } from "@/components/admin/LivePreviewCard";
import { Button } from "@/components/ui/Button";

export default function AddMealPage() {
  const router = useRouter();
  const { createMeal } = useAdmin();
  const [draft, setDraft] = useState<MealDraft>(emptyDraft);
  const [errors, setErrors] = useState<Partial<Record<keyof MealDraft, string>>>({});
  const [publishing, setPublishing] = useState(false);

  const publish = async () => {
    const nextErrors = validateDraft(draft);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setPublishing(true);
    try {
      await createMeal(draftToMealInput(draft));
      router.push(ROUTES.meals);
    } finally {
      setPublishing(false);
    }
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <AdminPageHeader
        title="Add New Meal"
        subtitle="Fill in the details — the preview updates as you type."
        action={
          <button
            type="button"
            onClick={() => router.push(ROUTES.meals)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest transition hover:text-forest-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest rounded-full px-2 py-1"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden /> Back to meals
          </button>
        }
      />

      <div className="mt-7 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <section className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-forest/5 sm:p-7" aria-label="Meal details form">
          <MealForm draft={draft} onChange={setDraft} errors={errors} />
          <div className="mt-7 flex flex-wrap justify-end gap-2.5 border-t border-cream-dark/70 pt-5">
            <Button variant="secondary" onClick={() => router.push(ROUTES.meals)} disabled={publishing}>
              Cancel
            </Button>
            <Button onClick={() => void publish()} disabled={publishing}>
              {publishing ? "Publishing…" : "Publish Meal"}
            </Button>
          </div>
        </section>

        <aside className="lg:sticky lg:top-6" aria-label="Live preview">
          <LivePreviewCard draft={draft} />
        </aside>
      </div>
    </main>
  );
}
