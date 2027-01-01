import type { Metadata } from "next";
import Link from "next/link";
import { ClientRedirect } from "@/components/ui/ClientRedirect";
import { buildCanonicalUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Our Story",
  alternates: {
    canonical: buildCanonicalUrl("/our-story"),
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function AboutRedirectPage() {
  return (
    <div className="pt-[72px] sm:pt-20 min-h-[60svh] flex items-center justify-center bg-ivory">
      <ClientRedirect to="/our-story" />
      <noscript>
        <meta httpEquiv="refresh" content="0;url=/our-story/" />
      </noscript>
      <div className="max-w-md mx-auto px-6 py-16 text-center space-y-4">
        <p className="font-sans text-[11px] uppercase tracking-[0.22em] text-bronze">
          Redirecting
        </p>
        <h1 className="font-serif text-2xl sm:text-3xl text-charcoal">
          Our Story
        </h1>
        <p className="font-sans text-sm text-charcoal/75 font-light">
          Taking you to{" "}
          <Link
            href="/our-story"
            className="underline decoration-umber/40 hover:text-bronze"
          >
            Ancient Art Gallery — Our Story
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
