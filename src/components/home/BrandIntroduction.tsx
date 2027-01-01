import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";

export function BrandIntroduction() {
  const { brandIntroduction } = siteConfig;

  return (
    <section className="gallery-section bg-ivory border-b hairline-border">
      <div className="gallery-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Editorial Copy */}
          <Reveal className="lg:col-span-6 space-y-6">
            <p className="font-sans text-[10.5px] sm:text-[11px] uppercase tracking-[0.22em] text-bronze font-medium">
              {brandIntroduction.eyebrow} · {siteConfig.legalEntity}
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-[3.1rem] leading-[1.1] tracking-[-0.015em] text-charcoal">
              {brandIntroduction.headline}
            </h2>
            <div className="space-y-4 font-sans text-sm sm:text-base leading-[1.82] text-charcoal/80 font-light max-w-xl">
              {brandIntroduction.paragraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4 sm:gap-6 font-sans">
              <Link
                href={brandIntroduction.ctaHref}
                className="group inline-flex items-center justify-center gap-3 px-6 sm:px-7 min-h-[44px] py-3 bg-charcoal text-ivory text-[11px] uppercase tracking-[0.18em] font-medium hover:bg-umber transition-colors duration-300"
              >
                <span>{brandIntroduction.ctaLabel}</span>
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <span className="text-[11px] uppercase tracking-[0.18em] text-olive">
                Othavadai Street · Mahabalipuram
              </span>
            </div>
          </Reveal>

          {/* Architectural Gallery Visual */}
          <Reveal delay={0.12} className="lg:col-span-6">
            <div className="relative aspect-[4/5] max-h-[75svh] w-full overflow-hidden bg-parchment">
              <Image
                src={brandIntroduction.image}
                alt={brandIntroduction.imageAlt}
                fill
                decoding="async"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <p className="mt-4 font-sans text-[10.5px] uppercase tracking-[0.18em] text-olive">
              Curated Presentation — Heritage Art &amp; Contemporary Spatial Form
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
