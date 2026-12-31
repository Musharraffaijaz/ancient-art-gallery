import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Mail, ShieldCheck } from "lucide-react";
import { getCollectionBySlug } from "@/data/collections";
import {
  galleryObjects,
  getObjectBySlugs,
  getRelatedObjects,
} from "@/data/objects";
import { buildCanonicalUrl, buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CatalogueButton } from "@/components/ui/CatalogueButton";
import { ObjectGallery } from "@/components/collections/ObjectGallery";

interface ObjectDetailPageProps {
  params: Promise<{ category: string; slug: string }>;
}

export async function generateStaticParams() {
  return galleryObjects.map((obj) => ({
    category: obj.collectionSlug,
    slug: obj.slug,
  }));
}

export async function generateMetadata({
  params,
}: ObjectDetailPageProps): Promise<Metadata> {
  const { category, slug } = await params;
  const item = getObjectBySlugs(category, slug);

  if (!item) {
    return {};
  }

  return buildPageMetadata({
    title: `${item.title} | ${item.collectionTitle}`,
    description: `${item.shortDescription} (${item.classification}) Presented by Ancient Art Gallery, Mahabalipuram.`,
    pathname: `/collections/${item.collectionSlug}/${item.slug}`,
    image: item.mainImage,
  });
}

export default async function ObjectDetailPage({
  params,
}: ObjectDetailPageProps) {
  const { category, slug } = await params;
  const item = getObjectBySlugs(category, slug);

  if (!item) {
    notFound();
  }

  const collection = getCollectionBySlug(item.collectionSlug);
  const related = getRelatedObjects(item);
  const specRows = [
    { label: "Reference", value: item.referenceCode },
    { label: "Collection", value: item.collectionTitle },
    { label: "Classification", value: item.classification },
    ...(item.specifications.material
      ? [{ label: "Material", value: item.specifications.material }]
      : []),
    ...(item.specifications.dimensions
      ? [{ label: "Dimensions", value: item.specifications.dimensions }]
      : []),
    ...(item.specifications.finish
      ? [{ label: "Finish", value: item.specifications.finish }]
      : []),
    ...(item.specifications.origin
      ? [{ label: "Origin", value: item.specifications.origin }]
      : []),
    ...(item.specifications.edition
      ? [{ label: "Edition", value: item.specifications.edition }]
      : []),
  ];

  const hasVerifiedPhysicalSpecs = Boolean(
    item.specifications.material ||
      item.specifications.dimensions ||
      item.specifications.origin
  );

  const visualArtworkSchema = {
    "@context": "https://schema.org",
    "@type": "VisualArtwork",
    name: item.title,
    description: item.shortDescription,
    artform: item.classification,
    url: buildCanonicalUrl(`/collections/${item.collectionSlug}/${item.slug}`),
    image: `${siteConfig.siteUrl.replace(/\/$/, "")}${item.mainImage}`,
    provider: {
      "@type": "ArtGallery",
      name: `${siteConfig.brandName} — ${siteConfig.legalEntity}`,
    },
  };

  return (
    <div className="pt-[72px] sm:pt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(visualArtworkSchema) }}
      />

      <section className="gallery-section-compact bg-ivory border-b hairline-border">
        <div className="gallery-container">
          <Breadcrumbs
            items={[
              { name: "Home", pathname: "/" },
              { name: "Collections", pathname: "/collections" },
              {
                name: item.collectionTitle,
                pathname: `/collections/${item.collectionSlug}`,
              },
              {
                name: item.title,
                pathname: `/collections/${item.collectionSlug}/${item.slug}`,
              },
            ]}
          />

          <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Multi-Image Gallery */}
            <div className="lg:col-span-6">
              <ObjectGallery
                images={item.galleryImages}
                objectTitle={item.title}
              />
            </div>

            {/* Object Editorial Details */}
            <div className="lg:col-span-6 space-y-7">
              <div className="space-y-4 pb-6 border-b hairline-border">
                <div className="flex flex-wrap items-center gap-3 font-sans text-[11px] uppercase tracking-[0.2em]">
                  <Link
                    href={`/collections/${item.collectionSlug}`}
                    className="text-bronze hover:text-charcoal transition-colors"
                  >
                    {item.collectionTitle}
                  </Link>
                  <span className="text-umber/40">/</span>
                  <span className="text-olive">{item.referenceCode}</span>
                </div>

                <h1 className="font-serif text-3xl sm:text-5xl leading-[1.09] text-charcoal">
                  {item.title}
                </h1>

                <p className="inline-block px-3 py-1 border border-umber/25 bg-ivory-soft font-sans text-[10.5px] uppercase tracking-[0.18em] text-umber">
                  {item.classification}
                </p>
              </div>

              {/* Editorial Narrative */}
              <div className="space-y-4 font-sans text-sm sm:text-base leading-[1.82] text-charcoal/85 font-light">
                {item.editorialDescription.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {/* Heritage Context & Legal Clarity */}
              <div className="p-6 bg-ivory-soft border hairline-border space-y-3">
                <p className="text-[10.5px] uppercase tracking-[0.22em] text-bronze">
                  Cultural Context &amp; Representation
                </p>
                <p className="text-sm text-charcoal/80 leading-relaxed font-light">
                  {item.heritageContext}
                </p>
                <p className="text-xs text-olive flex items-start gap-2 pt-1">
                  <ShieldCheck
                    className="w-4 h-4 shrink-0 mt-0.5 text-bronze"
                    aria-hidden="true"
                  />
                  <span>{item.provenanceStatement}</span>
                </p>
              </div>

              {/* Verified Specifications Ledger */}
              <div className="space-y-3">
                <h2 className="font-serif text-2xl text-charcoal">
                  Details &amp; Specifications
                </h2>
                <dl className="divide-y divide-umber/15 border-t border-b hairline-border text-sm">
                  {specRows.map((row) => (
                    <div
                      key={row.label}
                      className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                    >
                      <dt className="text-[11px] uppercase tracking-[0.2em] text-olive">
                        {row.label}
                      </dt>
                      <dd className="text-charcoal font-normal">{row.value}</dd>
                    </div>
                  ))}
                  {!hasVerifiedPhysicalSpecs && (
                    <div className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <dt className="text-[11px] uppercase tracking-[0.2em] text-olive">
                        Material, Dimensions &amp; Origin
                      </dt>
                      <dd className="text-charcoal/75 text-xs sm:text-right max-w-xs">
                        Verified specifications &amp; availability confirmed
                        directly by Ancient Art Gallery upon enquiry.
                      </dd>
                    </div>
                  )}
                </dl>
              </div>

              {/* Primary Enquiry & Catalogue Actions */}
              <div className="pt-2 space-y-4 font-sans">
                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                  <Link
                    href={`/contact?piece=${encodeURIComponent(
                      `${item.title} (${item.referenceCode})`
                    )}`}
                    className="inline-flex items-center justify-center gap-3 px-6 sm:px-7 min-h-[44px] py-3 bg-charcoal text-ivory text-[11px] uppercase tracking-[0.18em] font-medium hover:bg-umber transition-colors duration-300"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Enquire About This Piece</span>
                  </Link>

                  <CatalogueButton
                    collectionTitle={item.collectionTitle}
                    collectionPdfUrl={collection?.cataloguePdf}
                    variant="outline"
                    showDownload
                  />
                </div>

                {siteConfig.contact.email && (
                  <p className="text-xs text-olive">
                    Direct gallery desk:{" "}
                    <a
                      href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
                        `Enquiry: ${item.title} (${item.referenceCode})`
                      )}`}
                      className="underline text-charcoal hover:text-bronze"
                    >
                      {siteConfig.contact.email}
                    </a>
                    {siteConfig.contact.phone && ` · ${siteConfig.contact.phone}`}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Works */}
      {related.length > 0 && (
        <section className="gallery-section-compact bg-ivory-soft">
          <div className="gallery-container">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
              <div>
                <p className="font-sans text-[10.5px] sm:text-[11px] uppercase tracking-[0.22em] text-bronze mb-2">
                  Continue Exploring
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
                  Related Works
                </h2>
              </div>
              <Link
                href={`/collections/${item.collectionSlug}`}
                className="font-sans text-[11px] uppercase tracking-[0.18em] text-charcoal border-b border-umber/40 pb-1 hover:border-charcoal self-start sm:self-end"
              >
                Back to {item.collectionTitle}
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/collections/${rel.collectionSlug}/${rel.slug}`}
                  className="group block"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-parchment mb-4">
                    <Image
                      src={rel.mainImage}
                      alt={rel.mainImageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="text-[10.5px] uppercase tracking-[0.2em] text-bronze mb-1">
                    {rel.collectionTitle}
                  </p>
                  <h3 className="font-serif text-2xl text-charcoal group-hover:text-umber transition-colors">
                    {rel.title}
                  </h3>
                  <span className="mt-2 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-olive group-hover:text-charcoal">
                    <span>View Details</span>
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
