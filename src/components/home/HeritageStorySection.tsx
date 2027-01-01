import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";

export function HeritageStorySection() {
  const { heritageInspiration } = siteConfig;

  return (
    <section className="gallery-section bg-charcoal text-ivory">
      <div className="gallery-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Primary Monumental Image */}
          <Reveal className="lg:col-span-6">
            <div className="relative aspect-[4/5] max-h-[75svh] w-full overflow-hidden bg-charcoal-deep">
              <Image
                src={heritageInspiration.primaryImage}
                alt={heritageInspiration.primaryImageAlt}
                fill
                decoding="async"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          {/* Narrative & Secondary Detail Image */}
          <Reveal delay={0.12} className="lg:col-span-6 space-y-8">
            <div className="space-y-5">
              <p className="font-sans text-[10.5px] sm:text-[11px] uppercase tracking-[0.22em] text-sandstone font-medium">
                {heritageInspiration.eyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl lg:text-[2.95rem] leading-[1.1] tracking-[-0.015em] text-ivory">
                {heritageInspiration.headline}
              </h2>
              <div className="space-y-4 font-sans text-sm sm:text-base text-sandstone/85 leading-[1.82] font-light max-w-xl">
                {heritageInspiration.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              <div className="pt-2">
                <Link
                  href={heritageInspiration.ctaHref}
                  className="group inline-flex items-center justify-center gap-3 px-6 sm:px-7 min-h-[44px] py-3 border border-sandstone/50 text-ivory font-sans text-[11px] uppercase tracking-[0.18em] font-medium hover:bg-ivory hover:text-charcoal hover:border-ivory transition-colors duration-300"
                >
                  <span>{heritageInspiration.ctaLabel}</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            <div className="pt-6 border-t border-sandstone/15 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-7 relative aspect-[4/3] overflow-hidden bg-charcoal-deep">
                <Image
                  src={heritageInspiration.secondaryImage}
                  alt={heritageInspiration.secondaryImageAlt}
                  fill
                  decoding="async"
                  sizes="(max-width: 640px) 100vw, 30vw"
                  className="object-cover"
                />
              </div>
              <div className="sm:col-span-5 space-y-2">
                <p className="text-[10.5px] uppercase tracking-[0.22em] text-gold">
                  Stone &amp; Form
                </p>
                <p className="text-sm text-sandstone/80 leading-relaxed font-light">
                  In Mahabalipuram, centuries-old architectural monuments
                  continue to offer a timeless measure of proportion, relief and
                  material discipline.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
