import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { collections } from "@/data/collections";
import { galleryObjects } from "@/data/objects";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import { CatalogueButton } from "@/components/ui/CatalogueButton";

export const metadata: Metadata = buildPageMetadata({
  title: "Collections | Indian Sculptural & Decorative Objects",
  description:
    "Explore six curated categories from Ancient Art Gallery in Mahabalipuram: Sculptural Objects, Heritage & Decorative Arts, Indian Craft & Artistry, Kashmiri Heritage, Jewellery & Collectibles, and Souvenirs & Keepsakes.",
  pathname: "/collections",
  image: "/images/collections/sculptural-objects.webp",
});

export default function CollectionsPage() {
  return (
    <div className="pt-[72px] sm:pt-20">
      {/* Page Hero */}
      <section className="gallery-section-compact bg-ivory border-b hairline-border">
        <div className="gallery-container space-y-8">
          <Breadcrumbs
            items={[
              { name: "Home", pathname: "/" },
              { name: "Collections", pathname: "/collections" },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <p className="font-sans text-[10.5px] sm:text-[11px] uppercase tracking-[0.24em] text-bronze font-medium">
                Curated Portfolio
              </p>
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.35rem] leading-[1.08] text-charcoal">
                The Collections
              </h1>
              <p className="font-sans text-sm sm:text-base lg:text-lg text-charcoal/80 font-light max-w-2xl leading-relaxed">
                Presented as an editorial archive rather than a retail store, our
                collections introduce sculptural forms, heritage-inspired
                decorative objects and traditional crafts selected for private
                collectors, interior designers and international trade buyers.
              </p>
            </div>

            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <CatalogueButton variant="primary" />
            </div>
          </div>
        </div>
      </section>

      {/* Collection Categories Grid */}
      <section className="gallery-section bg-ivory-soft border-b hairline-border">
        <div className="gallery-container space-y-16 lg:space-y-20">
          {collections.map((collection, idx) => {
            const count = galleryObjects.filter(
              (obj) => obj.collectionSlug === collection.slug
            ).length;
            const isReversed = idx % 2 === 1;

            return (
              <Reveal key={collection.slug}>
                <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center pb-16 border-b hairline-border last:border-b-0 last:pb-0">
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? "lg:order-2" : ""
                    }`}
                  >
                    <Link
                      href={`/collections/${collection.slug}`}
                      className="group block relative aspect-[4/5] w-full overflow-hidden bg-parchment"
                    >
                      <Image
                        src={collection.coverImage}
                        alt={collection.coverAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 48vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </Link>
                  </div>

                  <div
                    className={`lg:col-span-6 space-y-6 ${
                      isReversed ? "lg:order-1" : ""
                    }`}
                  >
                    <p className="text-[11px] uppercase tracking-[0.24em] text-bronze">
                      {collection.eyebrow}
                    </p>
                    <h2 className="font-serif text-3xl sm:text-5xl text-charcoal leading-[1.1]">
                      <Link
                        href={`/collections/${collection.slug}`}
                        className="hover:text-umber transition-colors"
                      >
                        {collection.title}
                      </Link>
                    </h2>

                    <div className="space-y-4 text-base text-charcoal/80 leading-[1.8] font-light">
                      {collection.editorialIntro.map((paragraph, pIdx) => (
                        <p key={pIdx}>{paragraph}</p>
                      ))}
                    </div>

                    <p className="text-xs text-olive border-l-2 border-sandstone pl-4 py-1 leading-relaxed">
                      {collection.heritageContext}
                    </p>

                    <div className="pt-2 flex flex-wrap items-center gap-4">
                      <Link
                        href={`/collections/${collection.slug}`}
                        className="group inline-flex items-center justify-center gap-3 px-6 sm:px-7 min-h-[44px] py-3 bg-charcoal text-ivory font-sans text-[11px] uppercase tracking-[0.18em] font-medium hover:bg-umber transition-colors"
                      >
                        <span>
                          Explore Collection ({count}{" "}
                          {count === 1 ? "Study" : "Studies"})
                        </span>
                        <ArrowRight
                          className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>

                      <CatalogueButton
                        collectionTitle={collection.title}
                        collectionPdfUrl={collection.cataloguePdf}
                        variant="outline"
                      />
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Trade & Provenance Integrity Band */}
      <section className="gallery-section-compact bg-parchment/60">
        <div className="gallery-container grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-3">
            <p className="font-sans text-[10.5px] sm:text-[11px] uppercase tracking-[0.22em] text-bronze">
              Enquiry &amp; Representation Note
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
              Availability, specifications and trade sourcing are handled
              personally.
            </h2>
            <p className="font-sans text-sm text-charcoal/80 leading-relaxed max-w-2xl font-light">
              Ancient Art Gallery clearly distinguishes contemporary decorative
              works, heritage-inspired reproductions and traditional craft
              objects. Material notes, dimensions and trade pricing are
              confirmed directly upon enquiry.
            </p>
          </div>
          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <Link
              href="/trade"
              className="inline-flex items-center justify-center gap-3 px-6 sm:px-7 min-h-[44px] py-3 border border-umber/45 font-sans text-[11px] uppercase tracking-[0.18em] text-charcoal hover:bg-charcoal hover:text-ivory transition-colors"
            >
              <span>Trade &amp; Partnerships</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
