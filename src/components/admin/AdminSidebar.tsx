"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChefHat, LayoutGrid, Menu, UtensilsCrossed, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { ROUTES, stripBasePath } from "@/lib/constants";

const NAV = [
  { href: ROUTES.meals, label: "Meal Management", icon: UtensilsCrossed, match: (p: string) => p === "/admin/meals" },
  { href: ROUTES.addMeal, label: "Add New Meal", icon: LayoutGrid, match: (p: string) => p === "/admin/meals/new" },
  { href: ROUTES.kitchen, label: "Kitchen", icon: ChefHat, match: (p: string) => p.startsWith("/admin/kitchen") },
];

function SidebarBody({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = stripBasePath(usePathname());
  return (
    <div className="flex h-full flex-col">
      <Link href={ROUTES.home} onClick={onNavigate} className="flex items-center gap-2.5 px-5 pt-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream/60 rounded">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-cream font-display text-lg font-semibold text-forest">G</span>
        <span>
          <span className="block font-display text-lg font-semibold leading-none text-cream">Grace Home</span>
          <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.22em] text-cream/50">Admin</span>
        </span>
      </Link>

      <nav className="mt-8 flex-1 space-y-1.5 px-3" aria-label="Admin">
        {NAV.map((item) => {
          const active = item.match(pathname);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-full px-4 py-2.5 text-sm font-medium transition",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream/60",
                active ? "bg-gold text-forest-deep shadow-card" : "text-cream/75 hover:bg-white/10 hover:text-cream",
              )}
            >
              <Icon className="h-4.5 w-4.5 shrink-0" aria-hidden />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="m-3 rounded-2xl bg-white/10 p-4 ring-1 ring-white/10">
        <p className="flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold font-display text-sm font-semibold text-forest-deep">M</span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold text-cream">Mary Grace</span>
            <span className="block truncate text-xs text-cream/60">Kitchen manager</span>
          </span>
        </p>
      </div>
    </div>
  );
}

export function AdminSidebar() {
  const [open, setOpen] = useState(false);
  return (
    <>
      {/* desktop / tablet rail */}
      <aside className="sticky top-0 hidden h-screen w-60 shrink-0 bg-forest md:block lg:w-64">
        <SidebarBody />
      </aside>

      {/* mobile top bar */}
      <div className="sticky top-0 z-40 flex items-center justify-between bg-forest px-4 py-3 md:hidden">
        <span className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-cream font-display font-semibold text-forest">G</span>
          <span className="font-display text-lg font-semibold text-cream">Grace Home</span>
        </span>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open admin menu"
          className="rounded-full p-2 text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream/60"
        >
          <Menu className="h-6 w-6" />
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true" aria-label="Admin menu">
          <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className="absolute inset-0 bg-forest-deep/60" />
          <aside className="absolute inset-y-0 left-0 w-72 bg-forest shadow-lift">
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="absolute right-4 top-5 rounded-full p-1.5 text-cream/70 hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream/60"
            >
              <X className="h-5 w-5" />
            </button>
            <SidebarBody onNavigate={() => setOpen(false)} />
          </aside>
        </div>
      )}
    </>
  );
}
