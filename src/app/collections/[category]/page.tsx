import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { collections, getCollectionBySlug } from "@/data/collections";
import { getObjectsByCollection } from "@/data/objects";
import { getJournalArticleBySlug, formatJournalDate } from "@/lib/journal";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CatalogueButton } from "@/components/ui/CatalogueButton";
import { Reveal } from "@/components/ui/Reveal";

interface CollectionPageProps {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  return collections.map((collection) => ({
    category: collection.slug,
  }));
}

export async function generateMetadata({
  params,
}: CollectionPageProps): Promise<Metadata> {
  const { category } = await params;
  const collection = getCollectionBySlug(category);

  if (!collection) {
    return {};
  }

  return buildPageMetadata({
    title: `${collection.title} | Collections`,
    description: `${collection.shortDescription} Explore curated works and request the catalogue from Ancient Art Gallery, Mahabalipuram.`,
    pathname: `/collections/${collection.slug}`,
    image: collection.coverImage,
  });
}

export default async function CollectionDetailPage({
  params,
}: CollectionPageProps) {
  const { category } = await params;
  const collection = getCollectionBySlug(category);

  if (!collection) {
    notFound();
  }

  const objects = getObjectsByCollection(collection.slug);
  const relatedStories = collection.relatedJournalSlugs
    .map((slug) => getJournalArticleBySlug(slug))
    .filter((article): article is NonNullable<typeof article> =>
      Boolean(article)
    );

  return (
    <div className="pt-[72px] sm:pt-20">
      {/* Category Header */}
      <section className="gallery-section-compact bg-ivory border-b hairline-border">
        <div className="gallery-container">
          <Breadcrumbs
            items={[
              { name: "Home", pathname: "/" },
              { name: "Collections", pathname: "/collections" },
              {
                name: collection.title,
                pathname: `/collections/${collection.slug}`,
              },
            ]}
          />

          <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="font-sans text-[10.5px] sm:text-[11px] uppercase tracking-[0.22em] text-bronze font-medium">
                {collection.eyebrow}
              </p>
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.35rem] leading-[1.08] text-charcoal">
                {collection.title}
              </h1>
              <div className="space-y-4 font-sans text-sm sm:text-base text-charcoal/80 font-light leading-[1.82] max-w-2xl">
                {collection.editorialIntro.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
              <p className="font-sans text-xs text-olive border-l-2 border-sandstone pl-4 py-1 max-w-xl leading-relaxed">
                {collection.heritageContext}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
                <CatalogueButton
                  collectionTitle={collection.title}
                  collectionPdfUrl={collection.cataloguePdf}
                  variant="primary"
                  showDownload
                />
                <Link
                  href={`/contact?subject=${encodeURIComponent(
                    `Collection Enquiry: ${collection.title}`
                  )}`}
                  className="inline-flex items-center justify-center gap-2.5 px-6 min-h-[44px] py-3 border border-umber/40 font-sans text-[11px] uppercase tracking-[0.17em] text-charcoal hover:bg-charcoal hover:text-ivory transition-colors"
                >
                  <span>Enquire About This Collection</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] max-h-[70svh] w-full overflow-hidden bg-parchment">
                <Image
                  src={collection.coverImage}
                  alt={collection.coverAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Objects Grid */}
      <section className="gallery-section bg-ivory-soft border-b hairline-border">
        <div className="gallery-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <p className="font-sans text-[10.5px] sm:text-[11px] uppercase tracking-[0.22em] text-bronze mb-2">
                Curated Works
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
                Selected Objects in {collection.title}
              </h2>
            </div>
            <p className="font-sans text-xs uppercase tracking-[0.18em] text-olive">
              {objects.length} Representative{" "}
              {objects.length === 1 ? "Study" : "Studies"}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {objects.map((item, idx) => (
              <Reveal key={item.slug} delay={idx * 0.08}>
                <article className="group flex flex-col h-full">
                  <Link
                    href={`/collections/${item.collectionSlug}/${item.slug}`}
                    className="relative aspect-[4/5] w-full overflow-hidden bg-parchment mb-5"
                  >
                    <Image
                      src={item.mainImage}
                      alt={item.mainImageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </Link>

                  <div className="flex items-center justify-between text-[10.5px] uppercase tracking-[0.2em] text-olive mb-2">
                    <span>{item.classification}</span>
                    <span>{item.referenceCode}</span>
                  </div>

                  <h3 className="font-serif text-2xl text-charcoal">
                    <Link
                      href={`/collections/${item.collectionSlug}/${item.slug}`}
                      className="hover:text-umber transition-colors"
                    >
                      {item.title}
                    </Link>
                  </h3>

                  <p className="mt-2.5 text-sm text-charcoal/75 leading-relaxed font-light flex-1">
                    {item.shortDescription}
                  </p>

                  <div className="mt-5 pt-4 border-t hairline-border flex items-center justify-between">
                    <Link
                      href={`/collections/${item.collectionSlug}/${item.slug}`}
                      className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-charcoal hover:text-bronze transition-colors"
                    >
                      <span>View Details</span>
                      <ArrowRight
                        className="w-3 h-3 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                    <Link
                      href={`/contact?piece=${encodeURIComponent(
                        `${item.title} (${item.referenceCode})`
                      )}`}
                      className="text-[11px] uppercase tracking-[0.18em] text-olive hover:text-charcoal transition-colors"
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

      {/* Related Heritage Reading */}
      {relatedStories.length > 0 && (
        <section className="gallery-section-compact bg-ivory border-b hairline-border">
          <div className="gallery-container">
            <p className="font-sans text-[10.5px] sm:text-[11px] uppercase tracking-[0.22em] text-bronze mb-2">
              Cultural Context
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl text-charcoal mb-8 sm:mb-10">
              Further Reading from the Heritage Journal
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {relatedStories.map((story) => (
                <Link
                  key={story.slug}
                  href={`/journal/${story.slug}`}
                  className="group p-6 sm:p-8 border hairline-border bg-ivory-soft hover:border-umber/45 transition-colors flex flex-col justify-between gap-4"
                >
                  <div>
                    <p className="text-[10.5px] uppercase tracking-[0.2em] text-bronze mb-2">
                      {story.category} · {formatJournalDate(story.date)}
                    </p>
                    <h3 className="font-serif text-2xl text-charcoal group-hover:text-umber transition-colors">
                      {story.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-charcoal/75 font-light leading-relaxed">
                      {story.excerpt}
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
