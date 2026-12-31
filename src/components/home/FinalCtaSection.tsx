import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";
import { CatalogueButton } from "@/components/ui/CatalogueButton";

export function FinalCtaSection() {
  const { finalCta } = siteConfig;

  return (
    <section className="gallery-section bg-parchment/70 text-charcoal">
      <div className="gallery-container max-w-4xl text-center">
        <Reveal>
          <p className="font-sans text-[10.5px] sm:text-[11px] uppercase tracking-[0.24em] text-bronze font-medium mb-4">
            {finalCta.eyebrow}
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-[3.35rem] leading-[1.09] tracking-[-0.015em] text-charcoal">
            {finalCta.headline}
          </h2>
          <p className="mt-5 font-sans text-sm sm:text-base lg:text-lg text-charcoal/75 font-light max-w-xl mx-auto leading-relaxed">
            {finalCta.supportingText}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <CatalogueButton variant="primary" />
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 min-h-[44px] py-3 border border-umber/45 text-charcoal font-sans text-[11px] uppercase tracking-[0.17em] font-medium hover:bg-charcoal hover:text-ivory hover:border-charcoal transition-colors duration-300"
            >
              <span>Contact the Gallery</span>
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
