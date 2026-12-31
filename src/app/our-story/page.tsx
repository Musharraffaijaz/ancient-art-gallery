import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import { CatalogueButton } from "@/components/ui/CatalogueButton";

export const metadata: Metadata = buildPageMetadata({
  title: "Our Story | An Indian Heritage Art House in Mahabalipuram",
  description:
    "Learn about Ancient Art Gallery (Baba Enterprises) on Othavadai Street, Mahabalipuram—our cultural roots, curatorial ethos, and commitment to the responsible presentation of Indian heritage and decorative arts.",
  pathname: "/our-story",
  image: "/images/editorial/brand-gallery-space.webp",
});

export default function OurStoryPage() {
  return (
    <div className="pt-[72px] sm:pt-20">
      {/* 1. Opening Hero */}
      <section className="gallery-section-compact bg-ivory border-b hairline-border">
        <div className="gallery-container space-y-8">
          <Breadcrumbs
            items={[
              { name: "Home", pathname: "/" },
              { name: "Our Story", pathname: "/our-story" },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pt-2">
            <div className="lg:col-span-6 space-y-5">
              <p className="font-sans text-[10.5px] sm:text-[11px] uppercase tracking-[0.24em] text-bronze font-medium">
                Our Story · {siteConfig.legalEntity}
              </p>
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.35rem] leading-[1.08] text-charcoal">
                A Journey Through India’s Artistic Heritage.
              </h1>
              <p className="font-sans text-sm sm:text-base lg:text-lg text-charcoal/80 leading-[1.82] font-light">
                Ancient Art Gallery—operated by {siteConfig.legalEntity} on{" "}
                {siteConfig.address.formatted}—is dedicated to presenting Indian
                heritage-inspired sculpture, decorative arts, regional craft and
                curated collectible objects for an international audience.
              </p>
              <p className="font-sans text-sm sm:text-base text-charcoal/80 leading-[1.82] font-light">
                India’s artistic heritage is not merely something to look back at.
                It is something to preserve, appreciate, collect and bring into
                contemporary spaces.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/5] max-h-[75svh] w-full overflow-hidden bg-parchment">
                <Image
                  src="/images/editorial/brand-gallery-space.webp"
                  alt="Gallery room interior showing carved sandstone and bronze works on travertine plinths"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2 & 3. Roots in Mahabalipuram + Appreciation of Indian Art */}
      <section className="gallery-section bg-ivory-soft border-b hairline-border">
        <div className="gallery-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <Reveal className="lg:col-span-5">
            <div className="relative aspect-[4/5] max-h-[75svh] w-full overflow-hidden bg-parchment">
              <Image
                src="/images/editorial/mahabalipuram-shore.webp"
                alt="Coastal granite temple heritage in Mahabalipuram overlooking the Bay of Bengal"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7 space-y-12">
            <div className="space-y-4">
              <p className="text-[11px] uppercase tracking-[0.24em] text-bronze">
                02 · Roots in Mahabalipuram
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
                Situated Along an Ancient Shoreline of Stone &amp; Form
              </h2>
              <p className="text-base text-charcoal/80 leading-[1.82] font-light">
                Mahabalipuram—historically known as Mamallapuram—holds a singular
                place in the story of South Indian architecture and stone carving.
                Surrounded by living awareness of coastal granite sculpture,
                rock-cut sanctuaries and enduring artistic form, Othavadai Street
                offers a natural home for a gallery devoted to Indian decorative
                and sculptural heritage.
              </p>
              {/* Editable placeholder block for confirmed business history */}
              <div className="p-5 border border-dashed border-umber/35 bg-ivory text-xs text-olive leading-relaxed">
                <span className="uppercase tracking-[0.2em] text-umber font-medium block mb-1">
                  Editable Gallery Heritage Note (Awaiting Business Details)
                </span>
                Founding year, family or leadership history and specific
                milestones of Baba Enterprises can be inserted directly here once
                confirmed by the gallery—without inventing unverified claims.
              </div>
            </div>

            <div className="space-y-4 pt-8 border-t hairline-border">
              <p className="text-[11px] uppercase tracking-[0.24em] text-bronze">
                03 · Appreciation of Indian Art &amp; Heritage
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
                Dialogue Across Regions, Materials &amp; Centuries
              </h2>
              <p className="text-base text-charcoal/80 leading-[1.82] font-light">
                While anchored in Tamil Nadu’s coastal heritage, Ancient Art
                Gallery looks across the broader Indian artistic landscape—from
                stone and bronze sculptural languages to carved timber, regional
                decorative arts, Kashmiri ornamental motifs and intimate
                collectible objects.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4, 5 & 6. Curation, Philosophy, Responsible Representation */}
      <section className="gallery-section bg-charcoal text-ivory">
        <div className="gallery-container grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
          <Reveal className="space-y-4">
            <p className="text-[11px] uppercase tracking-[0.24em] text-gold">
              04 · Curation
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl text-ivory">
              Curated Over Mass-Market
            </h2>
            <p className="text-sm text-sandstone/85 leading-[1.8] font-light">
              Rather than presenting an anonymous marketplace catalogue, our
              focus rests on personal relationships, thoughtful selection and
              direct dialogue with collectors, galleries, architects and
              hospitality buyers.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="space-y-4">
            <p className="text-[11px] uppercase tracking-[0.24em] text-gold">
              05 · Philosophy
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl text-ivory">
              Experienced in Living Spaces
            </h2>
            <p className="text-sm text-sandstone/85 leading-[1.8] font-light">
              Artistic heritage remains vital when placed with intention inside
              contemporary architecture, galleries and private residences—where
              texture, shadow and material presence foster quiet reflection.
            </p>
          </Reveal>

          <Reveal delay={0.16} className="space-y-4">
            <p className="text-[11px] uppercase tracking-[0.24em] text-gold">
              06 · Responsible Representation
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl text-ivory">
              Clarity of Provenance &amp; Craft
            </h2>
            <p className="text-sm text-sandstone/85 leading-[1.8] font-light">
              We uphold strict integrity in terminology. Contemporary decorative
              objects, heritage-inspired reproductions and traditional craft
              pieces are presented transparently and never misrepresented as
              antiquities or monument fragments.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 7. Collaboration Invitation */}
      <section className="gallery-section-compact bg-parchment/60">
        <div className="gallery-container max-w-4xl text-center space-y-6">
          <p className="font-sans text-[10.5px] sm:text-[11px] uppercase tracking-[0.24em] text-bronze">
            07 · Invitation to Connect
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl text-charcoal leading-[1.1]">
            Begin a Conversation With Ancient Art Gallery
          </h2>
          <p className="font-sans text-sm sm:text-base text-charcoal/80 leading-relaxed font-light max-w-2xl mx-auto">
            Whether you are an international collector, interior designer,
            retail curator or hospitality team, we welcome personal enquiries and
            catalogue requests.
          </p>
          <div className="pt-4 flex flex-wrap items-center justify-center gap-3 sm:gap-4 font-sans">
            <CatalogueButton variant="primary" />
            <Link
              href="/trade"
              className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 min-h-[44px] py-3 border border-umber/45 text-[11px] uppercase tracking-[0.18em] text-charcoal hover:bg-charcoal hover:text-ivory transition-colors"
            >
              <span>Trade &amp; Partnerships</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 min-h-[44px] py-3 border border-umber/45 text-[11px] uppercase tracking-[0.18em] text-charcoal hover:bg-charcoal hover:text-ivory transition-colors"
            >
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
