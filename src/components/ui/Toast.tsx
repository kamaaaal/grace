"use client";

import { CheckCircle2 } from "lucide-react";

export function Toast({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2.5 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-cream shadow-lift animate-toast-in"
    >
      <CheckCircle2 className="h-4.5 w-4.5 shrink-0" aria-hidden />
      {message}
    </div>
  );
}
