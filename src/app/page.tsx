import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { HeroSection } from "@/components/home/HeroSection";
import { MealShowcase } from "@/components/home/MealShowcase";
import { mockMeals } from "@/lib/data/mock";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <MealShowcase meals={mockMeals} />
      </main>
      <SiteFooter />
    </>
  );
}
