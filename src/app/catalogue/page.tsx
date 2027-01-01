import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Download, FileText } from "lucide-react";
import { siteConfig } from "@/config/site";
import { collections } from "@/data/collections";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CatalogueRequestForm } from "@/components/forms/CatalogueRequestForm";

export const metadata: Metadata = buildPageMetadata({
  title: "Gallery Catalogue | Request or View PDF Editions",
  description:
    "Access available PDF catalogues or request the Ancient Art Gallery collection catalogue directly for interior designers, galleries, collectors and trade buyers.",
  pathname: "/catalogue",
  image: "/images/hero/slide-3-objects.webp",
});

export default function CataloguePage() {
  const mainPdf = siteConfig.catalogue.mainPdfUrl?.trim();
  const collectionCatalogues = collections.filter(
    (c) => Boolean(c.cataloguePdf && c.cataloguePdf.trim().length > 0)
  );

  return (
    <div className="pt-[72px] sm:pt-20">
      <section className="gallery-section-compact bg-ivory border-b hairline-border">
        <div className="gallery-container space-y-8">
          <Breadcrumbs
            items={[
              { name: "Home", pathname: "/" },
              { name: "Catalogue", pathname: "/catalogue" },
            ]}
          />

          <div className="max-w-3xl space-y-4">
            <p className="font-sans text-[10.5px] sm:text-[11px] uppercase tracking-[0.24em] text-bronze font-medium">
              Documentation &amp; Editions
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.35rem] leading-[1.08] text-charcoal">
              The Gallery Catalogue
            </h1>
            <p className="font-sans text-sm sm:text-base lg:text-lg text-charcoal/80 font-light leading-relaxed">
              Our curated catalogues provide galleries, interior studios,
              hospitality specifiers and private collectors with overview imagery,
              category summaries and enquiry references.
            </p>
          </div>
        </div>
      </section>

      <section className="gallery-section bg-ivory-soft">
        <div className="gallery-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* PDF Status / Download Panel */}
          <div className="lg:col-span-5 space-y-7">
            <div className="p-6 sm:p-8 lg:p-10 border hairline-border bg-ivory space-y-5">
              <p className="text-[11px] uppercase tracking-[0.22em] text-bronze">
                Digital PDF Edition
              </p>

              {mainPdf ? (
                <>
                  <h2 className="font-serif text-3xl text-charcoal">
                    {siteConfig.catalogue.mainTitle}
                  </h2>
                  <p className="text-sm text-charcoal/80 leading-relaxed font-light">
                    Open the digital PDF catalogue in a new browser tab or
                    download a copy for project specification and trade review.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <a
                      href={mainPdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-charcoal text-ivory text-xs uppercase tracking-[0.2em] hover:bg-umber transition-colors"
                    >
                      <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>View Catalogue</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={mainPdf}
                      download
                      className="inline-flex items-center gap-2 px-5 py-3.5 border border-umber/35 text-xs uppercase tracking-[0.18em] text-charcoal hover:border-charcoal transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Download PDF</span>
                    </a>
                  </div>
                </>
              ) : (
                <>
                  <h2 className="font-serif text-3xl text-charcoal">
                    Shared Directly Upon Request
                  </h2>
                  <p className="text-sm text-charcoal/80 leading-relaxed font-light">
                    Our current PDF catalogue edition is distributed directly in
                    response to private and trade enquiries so that our team can
                    share the most relevant collection selections for your needs.
                  </p>
                  <p className="text-xs text-olive leading-relaxed border-t hairline-border pt-4">
                    Note for gallery administration: Once a verified PDF file is
                    placed in <code className="text-charcoal">/public/catalogues/</code>{" "}
                    and configured in <code className="text-charcoal">siteConfig</code>,
                    direct View &amp; Download buttons activate automatically here
                    and across every collection and object page.
                  </p>
                </>
              )}
            </div>

            {collectionCatalogues.length > 0 && (
              <div className="p-8 border hairline-border bg-ivory space-y-4">
                <p className="text-[11px] uppercase tracking-[0.22em] text-bronze">
                  Collection-Specific Catalogues
                </p>
                <ul className="divide-y divide-umber/15">
                  {collectionCatalogues.map((col) => (
                    <li
                      key={col.slug}
                      className="py-3 flex items-center justify-between gap-4"
                    >
                      <span className="font-serif text-xl text-charcoal">
                        {col.title}
                      </span>
                      <a
                        href={col.cataloguePdf}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-umber hover:text-charcoal"
                      >
                        <span>View PDF</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="p-8 border hairline-border bg-parchment/55 space-y-3">
              <p className="text-[11px] uppercase tracking-[0.22em] text-bronze">
                International Trade &amp; Specifiers
              </p>
              <p className="text-sm text-charcoal/80 leading-relaxed font-light">
                Representing a gallery, hospitality group or architecture studio?
                Explore dedicated partnership enquiries.
              </p>
              <Link
                href="/trade"
                className="inline-block text-xs uppercase tracking-[0.2em] text-charcoal border-b border-umber/50 pb-1 hover:border-charcoal"
              >
                Visit Trade &amp; Partnerships
              </Link>
            </div>
          </div>

          {/* Request Catalogue Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-9 lg:p-12 border hairline-border bg-ivory">
              <p className="font-sans text-[10.5px] sm:text-[11px] uppercase tracking-[0.22em] text-bronze mb-2">
                Catalogue Enquiry Form
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-charcoal mb-4">
                Request Our Catalogue
              </h2>
              <p className="text-sm text-charcoal/75 leading-relaxed font-light mb-8">
                Complete the details below and Ancient Art Gallery (Baba
                Enterprises) will respond directly with the relevant catalogue
                material.
              </p>
              <Suspense
                fallback={
                  <div
                    className="h-[460px] bg-ivory-soft/60 border hairline-border"
                    aria-hidden="true"
                  />
                }
              >
                <CatalogueRequestForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
