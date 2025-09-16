import HeroSplitRTL from "@/components/HeroSplitRTL";
import TestimonialsStatic from "@/components/TestimonialsStatic";
import WhyUsSection from "@/components/WhyUsSection";
import BrandRibbon from "@/components/BrandRibbon";
import HomeHero from "@/components/HomeHero";

export default function Home() {
  return (
    <main className="min-h-screen">
      <HomeHero />
      {/* Existing sections follow the new hero */}
      <HeroSplitRTL />
      <WhyUsSection />
      <TestimonialsStatic />
      {/* Brand ribbon showcasing partner logos */}
      <BrandRibbon />
    </main>
  );
}
