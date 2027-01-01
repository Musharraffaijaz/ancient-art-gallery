import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { collections } from "@/data/collections";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function CollectionsGrid() {
  return (
    <section className="gallery-section bg-ivory-soft border-b hairline-border">
      <div className="gallery-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-16">
          <SectionHeading
            eyebrow="Curated Categories"
            title="Explore the Collections"
            description="Six distinct disciplines spanning architectural sculpture, heritage-inspired decorative arts, regional craftsmanship and collector objects."
          />
          <Link
            href="/collections"
            className="inline-flex items-center gap-2.5 min-h-[40px] font-sans text-[11px] uppercase tracking-[0.18em] text-charcoal border-b border-umber/40 pb-1 hover:border-charcoal transition-colors self-start lg:self-end shrink-0"
          >
            <span>View All Collections</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
          {collections.map((collection, idx) => (
            <Reveal key={collection.slug} delay={(idx % 3) * 0.08}>
              <Link
                href={`/collections/${collection.slug}`}
                className="group block"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-parchment mb-5">
                  <Image
                    src={collection.coverImage}
                    alt={collection.coverAlt}
                    fill
                    decoding="async"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                  />
                  <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/10 transition-colors duration-500" />
                </div>

                <p className="text-[10.5px] uppercase tracking-[0.22em] text-bronze mb-2">
                  {collection.eyebrow}
                </p>
                <h3 className="font-serif text-2xl sm:text-[1.75rem] text-charcoal group-hover:text-umber transition-colors">
                  {collection.title}
                </h3>
                <p className="mt-2.5 text-sm text-charcoal/75 leading-relaxed font-light">
                  {collection.shortDescription}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-charcoal/85 group-hover:text-bronze transition-colors">
                  <span>Explore Collection</span>
                  <ArrowRight
                    className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
