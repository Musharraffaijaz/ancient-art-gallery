import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { BrandIntroduction } from "@/components/home/BrandIntroduction";
import { CollectionsGrid } from "@/components/home/CollectionsGrid";
import { FeaturedObjectsSection } from "@/components/home/FeaturedObjectsSection";
import { HeritageStorySection } from "@/components/home/HeritageStorySection";
import { PhilosophySection } from "@/components/home/PhilosophySection";
import { JournalPreviewSection } from "@/components/home/JournalPreviewSection";
import { TradePartnersSection } from "@/components/home/TradePartnersSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export const metadata: Metadata = buildPageMetadata({
  title: `${siteConfig.brandName} | Indian Heritage Art & Curated Objects — Mahabalipuram`,
  description:
    "Discover Ancient Art Gallery (Baba Enterprises) in Mahabalipuram, Tamil Nadu, India. Curated sculptural works, Indian heritage decorative arts and trade partnerships for collectors, designers and galleries worldwide.",
  pathname: "/",
  image: "/images/hero/slide-1-heritage.webp",
});

export default function HomePage() {
  return (
    <>
      <HeroCarousel slides={siteConfig.heroSlides} />
      <BrandIntroduction />
      <CollectionsGrid />
      <FeaturedObjectsSection />
      <HeritageStorySection />
      <PhilosophySection />
      <JournalPreviewSection />
      <TradePartnersSection />
      <FinalCtaSection />
    </>
  );
}
