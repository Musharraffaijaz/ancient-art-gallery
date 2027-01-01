import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatJournalDate, getAllJournalArticles } from "@/lib/journal";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function JournalPreviewSection() {
  const articles = getAllJournalArticles().slice(0, 4);

  return (
    <section className="gallery-section bg-ivory border-b hairline-border">
      <div className="gallery-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-16">
          <SectionHeading
            eyebrow="Editorial & Research"
            title="The Heritage Journal"
            description="Essays exploring Mahabalipuram’s architectural lineage, Indian sculpture, temple masonry and regional craft traditions."
          />
          <Link
            href="/journal"
            className="inline-flex items-center gap-2.5 min-h-[40px] font-sans text-[11px] uppercase tracking-[0.18em] text-charcoal border-b border-umber/40 pb-1 hover:border-charcoal transition-colors self-start lg:self-end shrink-0"
          >
            <span>Explore All Stories</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 lg:gap-8">
          {articles.map((article, idx) => (
            <Reveal key={article.slug} delay={idx * 0.07}>
              <article className="group flex flex-col h-full">
                <Link
                  href={`/journal/${article.slug}`}
                  className="block relative aspect-[4/3] w-full overflow-hidden bg-parchment mb-5"
                >
                  <Image
                    src={article.coverImage}
                    alt={article.coverAlt}
                    fill
                    decoding="async"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                  />
                </Link>

                <div className="flex items-center gap-3 text-[10.5px] uppercase tracking-[0.18em] text-bronze mb-2">
                  <span>{article.category}</span>
                </div>

                <h3 className="font-serif text-xl sm:text-[1.45rem] leading-snug text-charcoal">
                  <Link
                    href={`/journal/${article.slug}`}
                    className="hover:text-umber transition-colors"
                  >
                    {article.title}
                  </Link>
                </h3>

                <p className="mt-2.5 text-xs text-olive uppercase tracking-[0.14em]">
                  {formatJournalDate(article.date)}
                </p>

                <p className="mt-3 text-sm text-charcoal/75 leading-relaxed font-light flex-1 line-clamp-3">
                  {article.excerpt}
                </p>

                <Link
                  href={`/journal/${article.slug}`}
                  className="mt-5 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-charcoal group-hover:text-bronze transition-colors"
                >
                  <span>Read Article</span>
                  <ArrowRight
                    className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
