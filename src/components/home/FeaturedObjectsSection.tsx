import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeaturedObjects } from "@/data/objects";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CatalogueButton } from "@/components/ui/CatalogueButton";

export function FeaturedObjectsSection() {
  const featured = getFeaturedObjects();

  return (
    <section className="gallery-section bg-ivory border-b hairline-border">
      <div className="gallery-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-16">
          <SectionHeading
            eyebrow="Selected Works"
            title="Curated Object Studies"
            description="Representative pieces illustrating the material presence, scale and architectural calm of our collections. Individual specifications are supplied upon confirmation."
          />
          <CatalogueButton variant="outline" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
          {featured.map((item, idx) => (
            <Reveal key={item.slug} delay={(idx % 3) * 0.08}>
              <article className="group flex flex-col h-full">
                <Link
                  href={`/collections/${item.collectionSlug}/${item.slug}`}
                  className="block relative aspect-[4/5] w-full overflow-hidden bg-parchment mb-5"
                >
                  <Image
                    src={item.mainImage}
                    alt={item.mainImageAlt}
                    fill
                    decoding="async"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </Link>

                <div className="flex items-center justify-between gap-4 text-[10.5px] uppercase tracking-[0.2em] text-olive mb-2">
                  <span>{item.collectionTitle}</span>
                  <span>{item.referenceCode}</span>
                </div>

                <h3 className="font-serif text-2xl text-charcoal leading-snug">
                  <Link
                    href={`/collections/${item.collectionSlug}/${item.slug}`}
                    className="hover:text-umber transition-colors"
                  >
                    {item.title}
                  </Link>
                </h3>

                <p className="mt-1.5 text-[11px] uppercase tracking-[0.16em] text-bronze">
                  {item.classification}
                </p>

                <p className="mt-3 text-sm text-charcoal/75 leading-relaxed font-light flex-1">
                  {item.shortDescription}
                </p>

                {/* Render Material / Dimensions ONLY when verified and supplied */}
                {(item.specifications.material ||
                  item.specifications.dimensions ||
                  item.specifications.origin) && (
                  <dl className="mt-4 pt-3 border-t hairline-border text-xs text-charcoal/75 space-y-1">
                    {item.specifications.material && (
                      <div className="flex justify-between gap-2">
                        <dt className="text-olive">Material</dt>
                        <dd>{item.specifications.material}</dd>
                      </div>
                    )}
                    {item.specifications.dimensions && (
                      <div className="flex justify-between gap-2">
                        <dt className="text-olive">Dimensions</dt>
                        <dd>{item.specifications.dimensions}</dd>
                      </div>
                    )}
                    {item.specifications.origin && (
                      <div className="flex justify-between gap-2">
                        <dt className="text-olive">Origin</dt>
                        <dd>{item.specifications.origin}</dd>
                      </div>
                    )}
                  </dl>
                )}

                <div className="mt-5 pt-4 border-t hairline-border flex items-center justify-between">
                  <Link
                    href={`/collections/${item.collectionSlug}/${item.slug}`}
                    className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-charcoal hover:text-bronze transition-colors"
                  >
                    <span>View Details</span>
                    <ArrowRight
                      className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    href={`/contact?piece=${encodeURIComponent(
                      `${item.title} (${item.referenceCode})`
                    )}`}
                    className="text-[10.5px] uppercase tracking-[0.18em] text-olive hover:text-charcoal transition-colors"
                  >
                    Enquire
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
