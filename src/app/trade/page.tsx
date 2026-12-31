import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import { CatalogueButton } from "@/components/ui/CatalogueButton";
import { TradeEnquiryForm } from "@/components/forms/TradeEnquiryForm";

export const metadata: Metadata = buildPageMetadata({
  title: "Trade & Partnerships | International B2B Enquiries",
  description:
    "Partner with Ancient Art Gallery (Baba Enterprises), Mahabalipuram. Trade enquiries welcomed from international galleries, interior designers, architects, hospitality groups, retailers and private collectors.",
  pathname: "/trade",
  image: "/images/editorial/trade-hospitality-interior.webp",
});

const PARTNER_PROFILES = [
  "International Retailers",
  "Art Galleries",
  "Interior Designers",
  "Architects",
  "Hospitality Groups & Boutique Hotels",
  "Importers & Distributors",
  "Private Collectors",
  "Cultural & Institutional Organisations",
];

export default function TradePage() {
  return (
    <div className="pt-[72px] sm:pt-20">
      {/* Hero */}
      <section className="gallery-section-compact bg-ivory border-b hairline-border">
        <div className="gallery-container space-y-8">
          <Breadcrumbs
            items={[
              { name: "Home", pathname: "/" },
              { name: "Trade & Partnerships", pathname: "/trade" },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pt-2">
            <div className="lg:col-span-6 space-y-5">
              <p className="font-sans text-[10.5px] sm:text-[11px] uppercase tracking-[0.24em] text-bronze font-medium">
                B2B &amp; Trade Desk · {siteConfig.legalEntity}
              </p>
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.35rem] leading-[1.08] text-charcoal">
                Building Connections Through Art and Heritage.
              </h1>
              <p className="font-sans text-sm sm:text-base lg:text-lg text-charcoal/80 leading-[1.82] font-light">
                Ancient Art Gallery welcomes personal and professional enquiries
                from international trade partners, interior studios, hospitality
                specifiers and collectors interested in Indian heritage-inspired
                sculptural and decorative objects.
              </p>
              <div className="pt-2">
                <CatalogueButton variant="outline" />
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-parchment">
                <Image
                  src="/images/editorial/trade-hospitality-interior.webp"
                  alt="Luxury architectural interior featuring carved sandstone relief panel and patinated bronze vessels"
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

      {/* Partner Sectors + Enquiry Form */}
      <section className="gallery-section bg-ivory-soft">
        <div className="gallery-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left Column: Who We Work With & Direct Channels */}
          <Reveal className="lg:col-span-5 space-y-7">
            <div className="p-6 sm:p-8 border hairline-border bg-ivory space-y-5">
              <p className="text-[11px] uppercase tracking-[0.22em] text-bronze">
                Who We Welcome
              </p>
              <h2 className="font-serif text-3xl text-charcoal">
                International Trade &amp; Collector Enquiries
              </h2>
              <p className="text-sm text-charcoal/80 leading-relaxed font-light">
                Availability, specifications, lead times and shipping options are
                confirmed directly by our team on a case-by-case basis through
                transparent communication.
              </p>
              <ul className="grid grid-cols-1 gap-2.5 pt-2 border-t hairline-border text-sm text-charcoal/85">
                {PARTNER_PROFILES.map((profile) => (
                  <li key={profile} className="flex items-center gap-3 py-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-bronze shrink-0" />
                    <span>{profile}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-8 border hairline-border bg-parchment/55 space-y-4">
              <p className="text-[11px] uppercase tracking-[0.22em] text-bronze">
                Direct Communication
              </p>
              <div className="space-y-2 text-sm text-charcoal/85">
                <p className="font-medium text-charcoal">
                  {siteConfig.brandName} ({siteConfig.legalEntity})
                </p>
                <p>{siteConfig.address.formatted}</p>
                {siteConfig.contact.email ? (
                  <p>
                    Email:{" "}
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="underline hover:text-bronze"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </p>
                ) : (
                  <p className="text-xs text-olive pt-1">
                    Direct email pending configuration in gallery settings;
                    enquiries sent via this form deliver directly to the gallery
                    upon Netlify deployment.
                  </p>
                )}
                {siteConfig.contact.phone && (
                  <p>
                    Telephone:{" "}
                    <a
                      href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                      className="underline hover:text-bronze"
                    >
                      {siteConfig.contact.phone}
                    </a>
                  </p>
                )}
              </div>
              <div className="pt-2">
                <Link
                  href="/collections"
                  className="text-xs uppercase tracking-[0.2em] text-charcoal border-b border-umber/45 pb-1 hover:border-charcoal"
                >
                  Review Collections Before Enquiring
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Trade Enquiry Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="p-6 sm:p-9 lg:p-12 border hairline-border bg-ivory">
              <p className="font-sans text-[10.5px] sm:text-[11px] uppercase tracking-[0.22em] text-bronze mb-2">
                Trade Partnership Form
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-charcoal mb-3">
                Submit a Trade Enquiry
              </h2>
              <p className="font-sans text-sm text-charcoal/75 font-light leading-relaxed mb-8">
                Share your organisation details, country and collection focus.
                Fields marked with an asterisk (*) are required.
              </p>
              <TradeEnquiryForm />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
