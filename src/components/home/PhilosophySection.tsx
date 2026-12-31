import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function PhilosophySection() {
  const { philosophy } = siteConfig;

  return (
    <section className="gallery-section bg-parchment/55 border-b hairline-border">
      <div className="gallery-container">
        <SectionHeading
          eyebrow={philosophy.eyebrow}
          title={philosophy.headline}
          className="mb-12 lg:mb-16"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l hairline-border">
          {philosophy.pillars.map((pillar, idx) => (
            <Reveal
              key={pillar.index}
              delay={idx * 0.08}
              className="p-6 sm:p-8 lg:p-9 border-r border-b hairline-border bg-ivory/65 flex flex-col justify-between min-h-0 lg:min-h-[240px]"
            >
              <span className="font-serif text-3xl text-bronze/80">
                {pillar.index}
              </span>
              <div className="mt-6 lg:mt-10 space-y-2.5">
                <h3 className="font-serif text-2xl sm:text-[1.65rem] text-charcoal">
                  {pillar.title}
                </h3>
                <p className="font-sans text-sm leading-[1.75] text-charcoal/75 font-light">
                  {pillar.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
