import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.brandName} (${siteConfig.legalEntity}), Othavadai Street, Mahabalipuram, Tamil Nadu, India.`,
  pathname: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-[72px] sm:pt-20">
      <section className="gallery-section-compact bg-ivory border-b hairline-border">
        <div className="max-w-4xl mx-auto px-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] sm:px-8 space-y-8">
          <Breadcrumbs
            items={[
              { name: "Home", pathname: "/" },
              { name: "Privacy Policy", pathname: "/privacy-policy" },
            ]}
          />

          <div className="space-y-4 pb-8 border-b hairline-border">
            <p className="text-[11px] uppercase tracking-[0.24em] text-bronze">
              Legal &amp; Governance
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-charcoal">
              Privacy Policy
            </h1>
            <p className="text-sm text-olive">
              {siteConfig.brandName} — {siteConfig.legalEntity} ·{" "}
              {siteConfig.address.formatted}
            </p>
          </div>

          <div className="gallery-prose">
            <p>
              This Privacy Policy outlines how {siteConfig.brandName}, operated
              by {siteConfig.legalEntity} ({siteConfig.address.formatted}),
              handles personal and business information submitted through this
              website.
            </p>

            <h2>1. Information Collected via Enquiries</h2>
            <p>
              When you submit a contact enquiry, trade partnership enquiry or
              catalogue request through our website forms, we collect only the
              information you voluntarily provide—such as your name, company or
              practice name, email address, telephone number (if provided),
              country and message details.
            </p>

            <h2>2. How We Use Information</h2>
            <p>Information submitted through this website is used solely to:</p>
            <ul>
              <li>Respond to collector, interior design and trade enquiries.</li>
              <li>Provide requested catalogues or collection specifications.</li>
              <li>
                Maintain direct business correspondence regarding availability,
                curation and orders.
              </li>
            </ul>
            <p>
              We do not sell, rent or distribute visitor enquiry information to
              third-party marketing brokers.
            </p>

            <h2>3. Hosting &amp; Form Delivery</h2>
            <p>
              This website is built for deployment via Netlify. When enquiry
              forms are submitted, form payloads are processed through the
              configured form handling service in order to deliver your enquiry
              to {siteConfig.legalEntity}.
            </p>

            <h2>4. Data Retention &amp; Contact</h2>
            <p>
              Enquiry correspondence is retained only as necessary to respond to
              your enquiry and support ongoing gallery or trade relationships.
              You may request correction or deletion of your enquiry details by
              contacting {siteConfig.brandName} directly via our Contact page
              {siteConfig.contact.email
                ? ` or at ${siteConfig.contact.email}`
                : ""}
              .
            </p>

            <p className="text-xs text-olive pt-4">
              Editorial Note: Before live public launch, {siteConfig.legalEntity}{" "}
              should review this Privacy Policy against local regulatory
              requirements and confirm the designated privacy contact email.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
