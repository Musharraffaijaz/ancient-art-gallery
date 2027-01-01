import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { collections } from "@/data/collections";
import { getAllJournalArticles, formatJournalDate } from "@/lib/journal";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { VideoHero } from "@/components/ui/VideoHero";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = buildPageMetadata({
  title: "Heritage & Craft | Architectural Lineage & Regional Traditions",
  description:
    "Explore the cultural and architectural inspiration behind Ancient Art Gallery—from the coastal stone traditions of Mahabalipuram and Pallava architecture to diverse Indian regional decorative crafts.",
  pathname: "/heritage-craft",
  image: "/images/editorial/stone-carving-detail.webp",
});

export default function HeritageCraftPage() {
  const featuredEssays = getAllJournalArticles().slice(0, 3);

  return (
    <div className="pt-[72px] sm:pt-20">
      {/* Header Intro */}
      <section className="gallery-section-compact bg-ivory border-b hairline-border">
        <div className="gallery-container space-y-8">
          <Breadcrumbs
            items={[
              { name: "Home", pathname: "/" },
              { name: "Heritage & Craft", pathname: "/heritage-craft" },
            ]}
          />

          <div className="max-w-3xl space-y-4">
            <p className="font-sans text-[10.5px] sm:text-[11px] uppercase tracking-[0.24em] text-bronze font-medium">
              Cultural Inspiration
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.35rem] leading-[1.08] text-charcoal">
              Heritage &amp; Craft
            </h1>
            <p className="font-sans text-sm sm:text-base lg:text-lg text-charcoal/80 font-light leading-relaxed">
              Every sculptural form and decorative object presented by Ancient
              Art Gallery exists within a wider cultural conversation shaped by
              Indian temple architecture, coastal stone traditions and regional
              artisanal vocabularies.
            </p>
          </div>
        </div>
      </section>

      {/* Ambient Video Interlude */}
      <VideoHero
        videoSrc="/videos/hero-heritage.mp4"
        posterSrc="/images/hero/slide-1-poster.webp"
        posterAlt="Aerial and architectural view of Mahabalipuram monuments along the Bay of Bengal"
        eyebrow="Architectural Inspiration"
        headline="Where Proportion, Shadow and Stone Endure"
        description="Understanding the architectural geometry and patient material discipline that inform Indian decorative art."
      />

      {/* Mahabalipuram Context & Material Dialogues */}
      <section className="gallery-section bg-ivory-soft border-b hairline-border">
        <div className="gallery-container space-y-16 lg:space-y-24">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-[11px] uppercase tracking-[0.24em] text-bronze">
                01 · Mahabalipuram &amp; Pallava Stone Legacy
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
                Granite Along the Coromandel Coast
              </h2>
              <p className="text-base text-charcoal/80 leading-[1.82] font-light">
                Inscribed by UNESCO in 1984, the Group of Monuments at
                Mahabalipuram stands among South India’s foundational achievements
                in rock-cut sanctuaries, monolithic shrines (the Pancha Rathas),
                open-air narrative relief and early structural masonry temples
                such as the 8th-century Shore Temple.
              </p>
              <p className="text-base text-charcoal/80 leading-[1.82] font-light">
                While Ancient Art Gallery is an independent business—not
                affiliated with historic monuments—living and working in
                Mahabalipuram nurtures a deep visual respect for granite proportion,
                relief depth and quiet dignity.
              </p>
              <Link
                href="/journal/mahabalipuram-ancient-shoreline-of-indian-art-and-architecture"
                className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.2em] text-charcoal border-b border-umber/40 pb-1 hover:border-charcoal"
              >
                <span>Read About Mahabalipuram</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-parchment">
                <Image
                  src="/images/hero/slide-4-mahabalipuram.png"
                  alt="Coastal granite monuments overlooking the Bay of Bengal at dawn"
                  fill
                  decoding="async"
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 lg:order-2 space-y-6">
              <p className="text-[11px] uppercase tracking-[0.24em] text-bronze">
                02 · Tactile Craft Disciplines
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
                From Monumental Relief to Interior Objects
              </h2>
              <p className="text-base text-charcoal/80 leading-[1.82] font-light">
                Across India, architectural details—lotus medallions, gateway
                arches, turned lamp vessels, carved wooden brackets and painted
                botanical surfaces—naturally found expression in domestic and
                collector-scale objects.
              </p>
              <p className="text-base text-charcoal/80 leading-[1.82] font-light">
                Our collections honour this continuity across South Indian stone
                and bronze aesthetics, carved timber, Kashmiri ornamental
                traditions and personal jewellery studies. Specific techniques and
                materials are documented transparently per verified piece.
              </p>
              <Link
                href="/collections"
                className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.2em] text-charcoal border-b border-umber/40 pb-1 hover:border-charcoal"
              >
                <span>Browse All Six Collections</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="lg:col-span-6 lg:order-1">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-parchment">
                <Image
                  src="/images/editorial/stone-carving-detail.webp"
                  alt="Stone carving relief work beside traditional iron chisels on a timber bench"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Regional Expressions Directory */}
      <section className="gallery-section bg-ivory border-b hairline-border">
        <div className="gallery-container">
          <div className="mb-10 sm:mb-12">
            <p className="font-sans text-[10.5px] sm:text-[11px] uppercase tracking-[0.22em] text-bronze mb-2">
              Explore by Discipline
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
              Collections Rooted in Craft &amp; Form
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {collections.map((col) => (
              <Link
                key={col.slug}
                href={`/collections/${col.slug}`}
                className="group p-7 border hairline-border bg-ivory-soft hover:border-umber/45 transition-colors flex flex-col justify-between gap-5"
              >
                <div className="space-y-2.5">
                  <p className="text-[10.5px] uppercase tracking-[0.2em] text-bronze">
                    {col.eyebrow}
                  </p>
                  <h3 className="font-serif text-2xl text-charcoal group-hover:text-umber transition-colors">
                    {col.title}
                  </h3>
                  <p className="text-sm text-charcoal/75 font-light leading-relaxed">
                    {col.shortDescription}
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-charcoal">
                  <span>View Collection</span>
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Related Journal Essays */}
      {featuredEssays.length > 0 && (
        <section className="gallery-section-compact bg-parchment/55">
          <div className="gallery-container">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-bronze mb-2">
                  Research &amp; Notes
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
                  Essays in the Heritage Journal
                </h2>
              </div>
              <Link
                href="/journal"
                className="text-xs uppercase tracking-[0.2em] text-charcoal border-b border-umber/40 pb-1 hover:border-charcoal"
              >
                All Journal Articles
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredEssays.map((essay) => (
                <Link
                  key={essay.slug}
                  href={`/journal/${essay.slug}`}
                  className="group bg-ivory border hairline-border p-7 flex flex-col justify-between gap-4 hover:border-umber/45 transition-colors"
                >
                  <div>
                    <p className="text-[10.5px] uppercase tracking-[0.2em] text-bronze mb-2">
                      {essay.category} · {formatJournalDate(essay.date)}
                    </p>
                    <h3 className="font-serif text-2xl text-charcoal group-hover:text-umber transition-colors">
                      {essay.title}
                    </h3>
                    <p className="mt-3 text-sm text-charcoal/75 font-light leading-relaxed line-clamp-3">
                      {essay.excerpt}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-charcoal">
                    <span>Read Article</span>
                    <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
