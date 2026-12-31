import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="pt-[72px] sm:pt-20 min-h-[70svh] flex items-center justify-center bg-ivory">
      <div className="max-w-xl mx-auto px-6 py-20 text-center space-y-6">
        <p className="font-sans text-[11px] uppercase tracking-[0.24em] text-bronze">
          Page Not Found · 404
        </p>
        <h1 className="font-serif text-3xl sm:text-5xl text-charcoal">
          This Gallery Room Could Not Be Found
        </h1>
        <p className="font-sans text-sm sm:text-base text-charcoal/75 font-light leading-relaxed">
          The page or collection entry you requested may have moved. Please
          return to the gallery homepage or browse our curated collections.
        </p>
        <div className="pt-4 flex flex-wrap items-center justify-center gap-4 font-sans">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2.5 px-7 min-h-[44px] py-3 bg-charcoal text-ivory text-[11px] uppercase tracking-[0.18em] hover:bg-umber transition-colors"
          >
            <span>Return Home</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/collections"
            className="inline-flex items-center justify-center px-7 min-h-[44px] py-3 border border-umber/40 text-[11px] uppercase tracking-[0.18em] text-charcoal hover:bg-charcoal hover:text-ivory transition-colors"
          >
            Explore Collections
          </Link>
        </div>
      </div>
    </div>
  );
}
