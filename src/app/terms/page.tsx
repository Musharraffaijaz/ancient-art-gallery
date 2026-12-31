import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Conditions",
  description: `Terms and Conditions of website use and object representation for ${siteConfig.brandName} (${siteConfig.legalEntity}), Mahabalipuram.`,
  pathname: "/terms",
});

export default function TermsPage() {
  return (
    <div className="pt-[72px] sm:pt-20">
      <section className="gallery-section-compact bg-ivory border-b hairline-border">
        <div className="max-w-4xl mx-auto px-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] sm:px-8 space-y-8">
          <Breadcrumbs
            items={[
              { name: "Home", pathname: "/" },
              { name: "Terms & Conditions", pathname: "/terms" },
            ]}
          />

          <div className="space-y-4 pb-8 border-b hairline-border">
            <p className="text-[11px] uppercase tracking-[0.24em] text-bronze">
              Legal &amp; Governance
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-charcoal">
              Terms &amp; Conditions
            </h1>
            <p className="text-sm text-olive">
              {siteConfig.brandName} — {siteConfig.legalEntity} ·{" "}
              {siteConfig.address.formatted}
            </p>
          </div>

          <div className="gallery-prose">
            <h2>1. Purpose of This Website</h2>
            <p>
              This website serves as an editorial and brand showcase for{" "}
              {siteConfig.brandName} ({siteConfig.legalEntity}), located on{" "}
              {siteConfig.address.formatted}. It operates exclusively as an
              enquiry-led heritage gallery rather than a direct online retail
              storefront or automated purchasing platform. All enquiries regarding
              availability, pricing, dimensions, shipping or trade terms are
              handled directly with our gallery team.
            </p>

            <h2>2. Representation of Objects &amp; Heritage Terminology</h2>
            <p>
              {siteConfig.brandName} clearly distinguishes contemporary
              decorative works, heritage-inspired reproductions and traditional
              craft objects. Unless accompanied by specific, formally verified
              documentation confirming otherwise, no piece presented on this
              website is represented as an antiquity, protected cultural property,
              or archaeological monument fragment.
            </p>

            <h2>3. Specifications, Availability &amp; Export Enquiries</h2>
            <p>
              Representative descriptions and imagery are provided for curatorial
              exploration. Exact materials, dimensions, availability and
              international shipping eligibility are confirmed in writing by{" "}
              {siteConfig.legalEntity} prior to any order agreement.
            </p>

            <h2>4. Intellectual Property</h2>
            <p>
              All editorial copy, curation layout, typography and brand assets
              presented on this site remain the property of {siteConfig.brandName}{" "}
              ({siteConfig.legalEntity}) unless otherwise attributed, and may not
              be reproduced commercially without prior written consent.
            </p>

            <h2>5. Cultural &amp; Monument References</h2>
            <p>
              References to Indian monuments and architectural heritage (including
              the Group of Monuments at Mahabalipuram) are strictly cultural and
              educational. {siteConfig.brandName} does not claim ownership of, or
              institutional affiliation with, public monuments.
            </p>

            <p className="text-xs text-olive pt-4">
              Editorial Note: Please ensure {siteConfig.legalEntity} reviews and
              finalises these Terms &amp; Conditions with qualified legal counsel
              prior to commercial launch.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
