import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  formatJournalDate,
  getAllJournalArticles,
  getAllJournalCategories,
  slugifyCategory,
} from "@/lib/journal";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = buildPageMetadata({
  title: "The Journal | Mahabalipuram Heritage, Indian Art & Architecture",
  description:
    "Editorial essays and research drafts from Ancient Art Gallery in Mahabalipuram—exploring Pallava architecture, Shore Temple, Pancha Rathas, South Indian stone carving and Indian craft traditions.",
  pathname: "/journal",
  image: "/images/editorial/mahabalipuram-shore.webp",
});

export default function JournalIndexPage() {
  const articles = getAllJournalArticles();
  const categories = getAllJournalCategories();
  const leadArticle = articles[0];
  const restArticles = articles.slice(1);

  return (
    <div className="pt-[72px] sm:pt-20">
      {/* Header */}
      <section className="gallery-section-compact bg-ivory border-b hairline-border">
        <div className="gallery-container space-y-7">
          <Breadcrumbs
            items={[
              { name: "Home", pathname: "/" },
              { name: "Journal", pathname: "/journal" },
            ]}
          />

          <div className="max-w-3xl space-y-4">
            <p className="font-sans text-[10.5px] sm:text-[11px] uppercase tracking-[0.24em] text-bronze font-medium">
              Editorial &amp; Cultural Archive
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.35rem] leading-[1.08] text-charcoal">
              The Heritage Journal
            </h1>
            <p className="font-sans text-sm sm:text-base lg:text-lg text-charcoal/80 font-light leading-relaxed">
              Reflections, architectural studies and curated notes on
              Mahabalipuram, Tamil Nadu heritage, Indian sculpture and
              decorative craft traditions.
            </p>
          </div>

          {/* Category Filter Pills */}
          <nav aria-label="Journal categories" className="pt-1 flex flex-wrap gap-2.5 sm:gap-3 font-sans">
            <Link
              href="/journal"
              className="min-h-[40px] inline-flex items-center px-4 py-2 text-[10.5px] uppercase tracking-[0.16em] bg-charcoal text-ivory border border-charcoal"
            >
              All Stories ({articles.length})
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/journal/category/${cat.slug}`}
                className="min-h-[40px] inline-flex items-center px-4 py-2 text-[10.5px] uppercase tracking-[0.16em] border border-umber/30 text-charcoal hover:border-charcoal hover:bg-parchment/60 transition-colors"
              >
                {cat.name} ({cat.count})
              </Link>
            ))}
          </nav>
        </div>
      </section>

      {/* Lead Story */}
      {leadArticle && (
        <section className="gallery-section-compact bg-ivory-soft border-b hairline-border">
          <div className="gallery-container">
            <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
              <div className="lg:col-span-7">
                <Link
                  href={`/journal/${leadArticle.slug}`}
                  className="group block relative aspect-[16/10] w-full overflow-hidden bg-parchment"
                >
                  <Image
                    src={leadArticle.coverImage}
                    alt={leadArticle.coverAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </Link>
              </div>

              <div className="lg:col-span-5 space-y-5">
                <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-bronze">
                  <span>Featured Essay</span>
                  <span className="text-umber/40">·</span>
                  <Link
                    href={`/journal/category/${slugifyCategory(leadArticle.category)}`}
                    className="hover:text-charcoal transition-colors"
                  >
                    {leadArticle.category}
                  </Link>
                </div>

                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1] text-charcoal">
                  <Link
                    href={`/journal/${leadArticle.slug}`}
                    className="hover:text-umber transition-colors"
                  >
                    {leadArticle.title}
                  </Link>
                </h2>

                <p className="text-xs uppercase tracking-[0.18em] text-olive">
                  {formatJournalDate(leadArticle.date)} ·{" "}
                  {leadArticle.readingTimeMinutes} min read
                </p>

                <p className="text-base text-charcoal/80 leading-relaxed font-light">
                  {leadArticle.excerpt}
                </p>

                <Link
                  href={`/journal/${leadArticle.slug}`}
                  className="group inline-flex items-center gap-3 px-7 py-3.5 bg-charcoal text-ivory text-xs uppercase tracking-[0.2em] hover:bg-umber transition-colors"
                >
                  <span>Read Article</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          </div>
        </section>
      )}

      {/* Remaining Journal Articles Grid */}
      <section className="gallery-section bg-ivory">
        <div className="gallery-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
            {restArticles.map((article, idx) => (
              <Reveal key={article.slug} delay={(idx % 3) * 0.06}>
                <article className="group flex flex-col h-full">
                  <Link
                    href={`/journal/${article.slug}`}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-parchment mb-5"
                  >
                    <Image
                      src={article.coverImage}
                      alt={article.coverAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                    />
                  </Link>

                  <div className="flex items-center justify-between gap-2 text-[10.5px] uppercase tracking-[0.2em] text-bronze mb-2">
                    <Link
                      href={`/journal/category/${slugifyCategory(article.category)}`}
                      className="hover:text-charcoal transition-colors"
                    >
                      {article.category}
                    </Link>
                    <span className="text-olive">
                      {article.readingTimeMinutes} min
                    </span>
                  </div>

                  <h2 className="font-serif text-2xl leading-snug text-charcoal">
                    <Link
                      href={`/journal/${article.slug}`}
                      className="hover:text-umber transition-colors"
                    >
                      {article.title}
                    </Link>
                  </h2>

                  <p className="mt-2 text-xs uppercase tracking-[0.16em] text-olive">
                    {formatJournalDate(article.date)}
                  </p>

                  <p className="mt-3 text-sm text-charcoal/75 leading-relaxed font-light flex-1">
                    {article.excerpt}
                  </p>

                  <Link
                    href={`/journal/${article.slug}`}
                    className="mt-5 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-charcoal group-hover:text-bronze transition-colors"
                  >
                    <span>Read Article</span>
                    <ArrowRight
                      className="w-3 h-3 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
