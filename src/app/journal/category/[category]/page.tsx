import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import {
  formatJournalDate,
  getAllJournalCategories,
  getJournalArticlesByCategory,
} from "@/lib/journal";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";

interface JournalCategoryPageProps {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  return getAllJournalCategories().map((cat) => ({
    category: cat.slug,
  }));
}

export async function generateMetadata({
  params,
}: JournalCategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const catInfo = getAllJournalCategories().find((c) => c.slug === category);
  if (!catInfo) return {};

  return buildPageMetadata({
    title: `${catInfo.name} | Heritage Journal`,
    description: `Read essays and research articles in the ${catInfo.name} category from Ancient Art Gallery, Mahabalipuram.`,
    pathname: `/journal/category/${catInfo.slug}`,
  });
}

export default async function JournalCategoryPage({
  params,
}: JournalCategoryPageProps) {
  const { category } = await params;
  const categories = getAllJournalCategories();
  const currentCat = categories.find((c) => c.slug === category);

  if (!currentCat) {
    notFound();
  }

  const articles = getJournalArticlesByCategory(category);

  return (
    <div className="pt-[72px] sm:pt-20">
      <section className="gallery-section-compact bg-ivory border-b hairline-border">
        <div className="gallery-container space-y-7">
          <Breadcrumbs
            items={[
              { name: "Home", pathname: "/" },
              { name: "Journal", pathname: "/journal" },
              {
                name: currentCat.name,
                pathname: `/journal/category/${currentCat.slug}`,
              },
            ]}
          />

          <div className="max-w-3xl space-y-4">
            <p className="font-sans text-[10.5px] sm:text-[11px] uppercase tracking-[0.24em] text-bronze font-medium">
              Journal Category
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.35rem] leading-[1.08] text-charcoal">
              {currentCat.name}
            </h1>
          </div>

          <nav aria-label="Journal categories" className="pt-1 flex flex-wrap gap-2.5 sm:gap-3 font-sans">
            <Link
              href="/journal"
              className="min-h-[40px] inline-flex items-center px-4 py-2 text-[10.5px] uppercase tracking-[0.16em] border border-umber/30 text-charcoal hover:border-charcoal transition-colors"
            >
              All Stories
            </Link>
            {categories.map((cat) => {
              const active = cat.slug === currentCat.slug;
              return (
                <Link
                  key={cat.slug}
                  href={`/journal/category/${cat.slug}`}
                  className={`min-h-[40px] inline-flex items-center px-4 py-2 text-[10.5px] uppercase tracking-[0.16em] border transition-colors ${
                    active
                      ? "bg-charcoal text-ivory border-charcoal"
                      : "border-umber/30 text-charcoal hover:border-charcoal"
                  }`}
                >
                  {cat.name} ({cat.count})
                </Link>
              );
            })}
          </nav>
        </div>
      </section>

      <section className="gallery-section bg-ivory-soft">
        <div className="gallery-container">
          {articles.length === 0 ? (
            <div className="py-12 text-center space-y-4">
              <p className="text-base text-charcoal/75">
                No articles are currently published in this category yet.
              </p>
              <Link
                href="/journal"
                className="inline-block text-xs uppercase tracking-[0.2em] text-charcoal border-b border-umber/45 pb-1"
              >
                Return to All Journal Stories
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
              {articles.map((article, idx) => (
                <Reveal key={article.slug} delay={idx * 0.06}>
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

                    <div className="flex items-center justify-between text-[10.5px] uppercase tracking-[0.2em] text-bronze mb-2">
                      <span>{article.category}</span>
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
          )}
        </div>
      </section>
    </div>
  );
}
