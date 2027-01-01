import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ContactEnquiryForm } from "@/components/forms/ContactEnquiryForm";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact the Gallery | Othavadai Street, Mahabalipuram",
  description:
    "Contact Ancient Art Gallery (Baba Enterprises) on Othavadai Street, Mahabalipuram, Tamil Nadu, India for collection enquiries, catalogue requests and international trade correspondence.",
  pathname: "/contact",
  image: "/images/hero/slide-4-mahabalipuram.webp",
});

export default function ContactPage() {
  return (
    <div className="pt-[72px] sm:pt-20">
      {/* Header */}
      <section className="gallery-section-compact bg-ivory border-b hairline-border">
        <div className="gallery-container space-y-8">
          <Breadcrumbs
            items={[
              { name: "Home", pathname: "/" },
              { name: "Contact", pathname: "/contact" },
            ]}
          />

          <div className="max-w-3xl space-y-4">
            <p className="font-sans text-[10.5px] sm:text-[11px] uppercase tracking-[0.24em] text-bronze font-medium">
              Direct Correspondence
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.35rem] leading-[1.08] text-charcoal">
              Contact the Gallery
            </h1>
            <p className="font-sans text-sm sm:text-base lg:text-lg text-charcoal/80 font-light leading-relaxed">
              We welcome enquiries from private collectors, galleries, interior
              designers and trade partners worldwide. Every correspondence is
              handled directly by {siteConfig.legalEntity}.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="gallery-section bg-ivory-soft">
        <div className="gallery-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Contact Details & Verified Location */}
          <div className="lg:col-span-5 space-y-7">
            <div className="p-6 sm:p-8 border hairline-border bg-ivory space-y-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-bronze mb-2">
                  Gallery House
                </p>
                <h2 className="font-serif text-3xl text-charcoal">
                  {siteConfig.brandName}
                </h2>
                <p className="text-xs uppercase tracking-[0.2em] text-olive mt-1">
                  {siteConfig.legalEntity}
                </p>
              </div>

              <div className="space-y-5 pt-4 border-t hairline-border text-sm text-charcoal/85">
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="w-4 h-4 text-bronze shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[10.5px] uppercase tracking-[0.2em] text-olive mb-1">
                      Address
                    </p>
                    <p className="leading-relaxed">
                      {siteConfig.address.street}
                      <br />
                      {siteConfig.address.town}, {siteConfig.address.state}
                      <br />
                      {siteConfig.address.country}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail
                    className="w-4 h-4 text-bronze shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[10.5px] uppercase tracking-[0.2em] text-olive mb-1">
                      Email
                    </p>
                    {siteConfig.contact.email ? (
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="underline decoration-umber/40 hover:text-bronze"
                      >
                        {siteConfig.contact.email}
                      </a>
                    ) : (
                      <p className="text-xs text-olive leading-relaxed">
                        Configurable gallery email address pending confirmation.
                        Please use the enquiry form alongside to contact us
                        directly.
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone
                    className="w-4 h-4 text-bronze shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[10.5px] uppercase tracking-[0.2em] text-olive mb-1">
                      Telephone
                    </p>
                    {siteConfig.contact.phone ? (
                      <a
                        href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                        className="underline decoration-umber/40 hover:text-bronze"
                      >
                        {siteConfig.contact.phone}
                      </a>
                    ) : (
                      <p className="text-xs text-olive leading-relaxed">
                        Configurable business telephone pending confirmation.
                      </p>
                    )}
                  </div>
                </div>

                {siteConfig.contact.whatsapp && (
                  <div className="flex items-start gap-3.5">
                    <MessageSquare
                      className="w-4 h-4 text-bronze shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[10.5px] uppercase tracking-[0.2em] text-olive mb-1">
                        WhatsApp
                      </p>
                      <a
                        href={siteConfig.contact.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-umber/40 hover:text-bronze"
                      >
                        Message Gallery on WhatsApp
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Verified Location Block (No fabricated coordinates) */}
            <div className="p-8 border hairline-border bg-parchment/55 space-y-4">
              <p className="text-[11px] uppercase tracking-[0.22em] text-bronze">
                Location · Mahabalipuram
              </p>
              <h3 className="font-serif text-2xl text-charcoal">
                Othavadai Street, Mahabalipuram
              </h3>
              <p className="text-sm text-charcoal/80 leading-relaxed font-light">
                Located in the coastal heritage town of Mahabalipuram
                (Mamallapuram), Tamil Nadu, India. Exact street-number map
                coordinates and visiting hours can be added once confirmed by the
                gallery.
              </p>
              <a
                href={siteConfig.address.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-charcoal border-b border-umber/45 pb-1 hover:border-charcoal"
              >
                <span>Locate Othavadai Street on Google Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            {/* Trade CTA */}
            <div className="p-8 bg-charcoal text-ivory space-y-4">
              <p className="text-[11px] uppercase tracking-[0.22em] text-gold">
                International Trade Buyers
              </p>
              <h3 className="font-serif text-2xl text-ivory">
                Planning a Retail, Gallery or Hospitality Project?
              </h3>
              <p className="text-sm text-sandstone/85 font-light leading-relaxed">
                Visit our dedicated Trade &amp; Partnerships page for B2B
                project specifications and partnership enquiries.
              </p>
              <Link
                href="/trade"
                className="inline-block px-6 py-3 border border-sandstone/50 text-xs uppercase tracking-[0.2em] text-ivory hover:bg-ivory hover:text-charcoal transition-colors"
              >
                Go to Trade Enquiries
              </Link>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-9 lg:p-12 border hairline-border bg-ivory">
              <p className="font-sans text-[10.5px] sm:text-[11px] uppercase tracking-[0.22em] text-bronze mb-2">
                Enquiry Form
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-charcoal mb-3">
                Send a Message
              </h2>
              <p className="font-sans text-sm text-charcoal/75 font-light leading-relaxed mb-8">
                Complete the form below to enquire about an object, request our
                catalogue or begin a personal discussion with Ancient Art
                Gallery.
              </p>
              <Suspense
                fallback={
                  <div
                    className="h-[520px] bg-ivory-soft/60 border hairline-border"
                    aria-hidden="true"
                  />
                }
              >
                <ContactEnquiryForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
