import type { ReactNode } from "react";

export function AdminPageHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 className="font-display text-2xl font-semibold text-forest sm:text-3xl">{title}</h1>
        <p className="mt-1 text-sm text-ink/60">{subtitle}</p>
      </div>
      {action}
    </div>
  );
}
