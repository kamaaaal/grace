import Link from "next/link";
import { ROUTES } from "@/lib/constants";

export function SiteFooter() {
  return (
    <footer id="about" className="mt-auto bg-forest text-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <p className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-cream font-display text-lg font-semibold text-forest">G</span>
            <span className="font-display text-xl font-semibold">Grace Home</span>
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/70">
            Traditional Kerala meals and family platters, prepared fresh
            every morning in our home kitchen.
          </p>
        </div>
        <nav aria-label="Footer">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-cream/50">Explore</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><a href="#meals" className="text-cream/80 transition hover:text-cream">Our Meals</a></li>
            <li><Link href={ROUTES.meals} className="text-cream/80 transition hover:text-cream">Admin</Link></li>
            <li><Link href={ROUTES.kitchen} className="text-cream/80 transition hover:text-cream">Kitchen</Link></li>
          </ul>
        </nav>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-cream/50">Visit us</p>
          <address className="mt-4 space-y-2 text-sm not-italic text-cream/80">
            <p>12 Spice Lane, Green Valley</p>
            <p>Open daily · 9am – 9pm</p>
            <p>
              <a href="tel:+15550123456" className="transition hover:text-cream">+1 (555) 012-3456</a>
            </p>
          </address>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <p className="mx-auto max-w-7xl px-4 py-5 text-xs text-cream/50 sm:px-6 lg:px-8">
          © 2026 Grace Home. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
