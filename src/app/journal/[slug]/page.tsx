import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { ArrowRight } from "lucide-react";
import {
  formatJournalDate,
  getAllJournalArticles,
  getJournalArticleBySlug,
  getRelatedJournalArticles,
  slugifyCategory,
} from "@/lib/journal";
import { getCollectionBySlug } from "@/data/collections";
import { buildArticleJsonLd, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CatalogueButton } from "@/components/ui/CatalogueButton";

interface JournalArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllJournalArticles().map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: JournalArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getJournalArticleBySlug(slug);

  if (!article) return {};

  return buildPageMetadata({
    title: article.seoTitle,
    description: article.metaDescription,
    pathname: `/journal/${article.slug}`,
    image: article.coverImage,
    type: "article",
  });
}

const mdxComponents = {
  a: (props: React.ComponentPropsWithoutRef<"a">) => {
    const href = props.href || "";
    if (href.startsWith("/")) {
      return <Link href={href}>{props.children}</Link>;
    }
    return (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {props.children}
      </a>
    );
  },
};

export default async function JournalArticlePage({
  params,
}: JournalArticlePageProps) {
  const { slug } = await params;
  const article = getJournalArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = getRelatedJournalArticles(
    article.slug,
    article.category,
    3
  );
  const relatedCollections = (article.relatedCollections || [])
    .map((cSlug) => getCollectionBySlug(cSlug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const articleSchema = buildArticleJsonLd({
    title: article.title,
    description: article.metaDescription,
    pathname: `/journal/${article.slug}`,
    image: article.coverImage,
    datePublished: article.date,
    dateModified: article.updatedAt,
    category: article.category,
  });

  return (
    <div className="pt-[72px] sm:pt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <article>
        {/* Article Hero Header */}
        <header className="gallery-section-compact bg-ivory border-b hairline-border">
          <div className="max-w-4xl mx-auto px-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] sm:px-8 space-y-6">
            <Breadcrumbs
              items={[
                { name: "Home", pathname: "/" },
                { name: "Journal", pathname: "/journal" },
                {
                  name: article.category,
                  pathname: `/journal/category/${slugifyCategory(article.category)}`,
                },
                { name: article.title, pathname: `/journal/${article.slug}` },
              ]}
            />

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3 font-sans text-[10.5px] sm:text-[11px] uppercase tracking-[0.2em] text-bronze">
                <Link
                  href={`/journal/category/${slugifyCategory(article.category)}`}
                  className="hover:text-charcoal transition-colors"
                >
                  {article.category}
                </Link>
                <span className="text-umber/40">·</span>
                <span className="text-olive">
                  {article.readingTimeMinutes} min read
                </span>
                {article.editorialStatus === "draft-editorial" && (
                  <>
                    <span className="text-umber/40">·</span>
                    <span className="text-olive">Editable Heritage Draft</span>
                  </>
                )}
              </div>

              <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.3rem] leading-[1.09] text-charcoal">
                {article.title}
              </h1>

              <p className="font-sans text-base sm:text-lg text-charcoal/80 leading-relaxed font-light">
                {article.excerpt}
              </p>

              <div className="pt-1 flex flex-wrap gap-5 font-sans text-xs uppercase tracking-[0.16em] text-olive">
                <span>Published: {formatJournalDate(article.date)}</span>
                {article.updatedAt && article.updatedAt !== article.date && (
                  <span>Updated: {formatJournalDate(article.updatedAt)}</span>
                )}
              </div>
            </div>
          </div>

          <div className="max-w-5xl mx-auto px-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] sm:px-8 mt-8 sm:mt-10">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-parchment">
              <Image
                src={article.coverImage}
                alt={article.coverAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover"
              />
            </div>
          </div>
        </header>

        {/* MDX Body */}
        <section className="gallery-section-compact bg-ivory-soft border-b hairline-border">
          <div className="max-w-3xl mx-auto px-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] sm:px-8">
            <div className="gallery-prose">
              <MDXRemote
                source={article.content}
                components={mdxComponents}
                options={{
                  mdxOptions: {
                    remarkPlugins: [remarkGfm],
                  },
                }}
              />
            </div>

            {/* Sources Reference */}
            {article.sources && article.sources.length > 0 && (
              <div className="mt-14 pt-8 border-t hairline-border space-y-3">
                <p className="text-[11px] uppercase tracking-[0.22em] text-bronze">
                  Reference Sources &amp; Attribution
                </p>
                <ul className="space-y-1.5 text-sm text-charcoal/75 font-light">
                  {article.sources.map((src) => (
                    <li key={src}>· {src}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Related Collections Callout */}
            {relatedCollections.length > 0 && (
              <div className="mt-12 p-8 bg-ivory border hairline-border space-y-5">
                <p className="text-[11px] uppercase tracking-[0.22em] text-bronze">
                  Explore Related Collections
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {relatedCollections.map((col) => (
                    <Link
                      key={col.slug}
                      href={`/collections/${col.slug}`}
                      className="group p-4 border hairline-border hover:border-charcoal transition-colors flex items-center justify-between gap-3"
                    >
                      <div>
                        <p className="font-serif text-xl text-charcoal">
                          {col.title}
                        </p>
                        <p className="text-xs text-olive">Explore category</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-bronze group-hover:translate-x-1 transition-transform" />
                    </Link>
                  ))}
                </div>
                <div className="pt-2 flex flex-wrap gap-4">
                  <CatalogueButton variant="primary" />
                  <Link
                    href="/contact"
                    className="inline-flex items-center px-6 py-3.5 border border-umber/40 text-xs uppercase tracking-[0.18em] text-charcoal hover:bg-charcoal hover:text-ivory transition-colors"
                  >
                    Contact the Gallery
                  </Link>
                </div>
              </div>
            )}
          </div>
        </section>
      </article>

      {/* Further Stories */}
      {relatedArticles.length > 0 && (
        <section className="gallery-section-compact bg-ivory">
          <div className="gallery-container">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-bronze mb-2">
                  Continue Reading
                </p>
                <h2 className="font-serif text-3xl text-charcoal">
                  Further Heritage Stories
                </h2>
              </div>
              <Link
                href="/journal"
                className="text-xs uppercase tracking-[0.2em] text-charcoal border-b border-umber/40 pb-1 hover:border-charcoal"
              >
                All Journal Essays
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/journal/${rel.slug}`}
                  className="group block"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-parchment mb-4">
                    <Image
                      src={rel.coverImage}
                      alt={rel.coverAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="text-[10.5px] uppercase tracking-[0.2em] text-bronze mb-1">
                    {rel.category}
                  </p>
                  <h3 className="font-serif text-2xl text-charcoal group-hover:text-umber transition-colors leading-snug">
                    {rel.title}
                  </h3>
                  <p className="mt-2 text-xs uppercase tracking-[0.16em] text-olive">
                    {formatJournalDate(rel.date)}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
