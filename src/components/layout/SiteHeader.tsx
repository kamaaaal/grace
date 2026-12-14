"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { ROUTES, withBasePath } from "@/lib/constants";

const LINKS = [
  { href: "#meals", label: "Our Meals" },
  { href: "#about", label: "About" },
  { href: ROUTES.meals, label: "Admin" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-300",
        scrolled || open ? "bg-cream/90 shadow-[0_1px_0_rgb(23_60_45/0.08)] backdrop-blur-md" : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest rounded-full">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-forest font-display text-lg font-semibold text-cream">
            G
          </span>
          <span className="font-display text-xl font-semibold tracking-tight text-forest">
            Grace Home
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={withBasePath(l.href)}
              className="text-sm font-medium text-ink/70 transition hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest rounded"
            >
              {l.label}
            </a>
          ))}
          <a href="#meals">
            <Button size="sm">Order Now</Button>
          </a>
        </nav>

        <button
          type="button"
          className="rounded-full p-2 text-forest md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-forest/10 bg-cream px-4 pb-5 pt-2 md:hidden" aria-label="Mobile">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={withBasePath(l.href)}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-3 py-3 text-base font-medium text-ink/80 hover:bg-cream-light hover:text-forest"
            >
              {l.label}
            </a>
          ))}
          <a href="#meals" onClick={() => setOpen(false)} className="mt-2 block">
            <Button className="w-full">Order Now</Button>
          </a>
        </nav>
      )}
    </header>
  );
}
