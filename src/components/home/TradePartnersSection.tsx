import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function TradePartnersSection() {
  const { tradeSection } = siteConfig;

  return (
    <section className="gallery-section bg-ivory-soft border-b hairline-border">
      <div className="gallery-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <Reveal className="lg:col-span-5 space-y-7">
            <SectionHeading
              eyebrow={tradeSection.eyebrow}
              title={tradeSection.headline}
              description={tradeSection.supportingCopy}
            />

            <div className="relative aspect-[16/10] w-full overflow-hidden bg-parchment">
              <Image
                src={tradeSection.image}
                alt={tradeSection.imageAlt}
                fill
                decoding="async"
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>

            <Link
              href={tradeSection.ctaHref}
              className="group inline-flex items-center justify-center gap-3 px-6 sm:px-7 min-h-[44px] py-3 bg-charcoal text-ivory font-sans text-[11px] uppercase tracking-[0.18em] font-medium hover:bg-umber transition-colors duration-300"
            >
              <span>{tradeSection.ctaLabel}</span>
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </Reveal>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 border-t border-l hairline-border">
            {tradeSection.audiences.map((audience, idx) => (
              <Reveal
                key={audience.title}
                delay={idx * 0.05}
                className="p-6 sm:p-8 border-r border-b hairline-border bg-ivory/75 space-y-2"
              >
                <p className="font-sans text-[10.5px] uppercase tracking-[0.2em] text-bronze">
                  0{idx + 1}
                </p>
                <h3 className="font-serif text-xl sm:text-2xl text-charcoal">
                  {audience.title}
                </h3>
                <p className="font-sans text-sm leading-relaxed text-charcoal/75 font-light">
                  {audience.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
