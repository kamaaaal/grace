import Image from "next/image";
import { ArrowRight, Clock3, Leaf } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { withBasePath } from "@/lib/constants";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-28 sm:pt-32" aria-label="Welcome">
      {/* decorative soft radial, echoing blank frame H1 */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 45% at 50% 108%, rgb(130 112 83 / 0.35), transparent 70%)",
        }}
      />
      {/* dark-green curved shape, right edge (H2) */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-24 hidden h-[420px] w-[320px] rounded-[999px] bg-forest lg:block"
        style={{ borderRadius: "999px 0 0 999px" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 top-40 hidden h-44 w-44 overflow-hidden rounded-full ring-4 ring-cream lg:block"
      >
        <Image
          src={withBasePath("/images/meal-thali-c.jpg")}
          alt=""
          fill
          sizes="176px"
          className="object-cover"
        />
      </div>

      {/* ingredient cutouts */}
      <Image
        src={withBasePath("/images/ingredient-chilli-large.png")}
        alt=""
        aria-hidden
        width={64}
        height={172}
        className="pointer-events-none absolute left-[6%] top-40 hidden rotate-12 opacity-90 xl:block"
      />
      <Image
        src={withBasePath("/images/ingredient-cinnamon.png")}
        alt=""
        aria-hidden
        width={150}
        height={112}
        className="pointer-events-none absolute right-[18%] top-[340px] hidden -rotate-6 opacity-90 xl:block"
      />

      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-olive">
          Home-style Kerala kitchen
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.08] text-forest sm:text-6xl lg:text-7xl">
          Traditional meals,
          <br />
          <span className="italic font-medium">cooked like home</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-ink/65 sm:text-lg">
          From slow-simmered curries to crisp pappadams — every plate is
          prepared fresh each morning, just like at ammachi&rsquo;s table.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a href="#meals">
            <Button size="lg">
              Explore Meals <ArrowRight className="h-4 w-4" aria-hidden />
            </Button>
          </a>
          <a href="#about">
            <Button size="lg" variant="secondary">
              Our Story
            </Button>
          </a>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-ink/60">
          <span className="inline-flex items-center gap-1.5">
            <Leaf className="h-4 w-4 text-forest" aria-hidden /> Fresh ingredients daily
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock3 className="h-4 w-4 text-forest" aria-hidden /> Ready in under 35 minutes
          </span>
        </div>
      </div>

      <div className="relative mx-auto mt-10 max-w-4xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-[2rem] shadow-lift ring-1 ring-forest/10">
          <Image
            src={withBasePath("/images/hero-thali-oval.jpg")}
            alt="Oval thali plate with rice mound, fish curry, fried fish and sides"
            width={1774}
            height={887}
            priority
            sizes="(max-width: 768px) 100vw, 896px"
            className="h-auto w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
