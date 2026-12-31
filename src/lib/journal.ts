import fs from "fs";
import path from "path";
import matter from "gray-matter";

const JOURNAL_DIR = path.join(process.cwd(), "content", "journal");

export const JOURNAL_CATEGORIES = [
  "Mahabalipuram Heritage",
  "Indian Architecture",
  "Sculpture & Craftsmanship",
  "Indian Art & Culture",
  "Regional Heritage",
  "Behind the Collection",
] as const;

export type JournalCategory = (typeof JOURNAL_CATEGORIES)[number] | string;

export interface JournalFrontmatter {
  title: string;
  slug: string;
  date: string;
  updatedAt?: string;
  category: JournalCategory;
  excerpt: string;
  coverImage: string;
  coverAlt: string;
  seoTitle: string;
  metaDescription: string;
  editorialStatus?: "draft-editorial" | "verified";
  sources?: string[];
  relatedCollections?: string[];
}

export interface JournalArticle extends JournalFrontmatter {
  content: string;
  readingTimeMinutes: number;
}

function estimateReadingTime(markdown: string): number {
  const words = markdown.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.ceil(words / 210));
}

export function getAllJournalArticles(): JournalArticle[] {
  if (!fs.existsSync(JOURNAL_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(JOURNAL_DIR)
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"));

  const articles = files.map((filename) => {
    const raw = fs.readFileSync(path.join(JOURNAL_DIR, filename), "utf8");
    const { data, content } = matter(raw);
    const fm = data as Partial<JournalFrontmatter>;
    const slug = fm.slug || filename.replace(/\.(mdx|md)$/, "");

    return {
      title: fm.title || "Untitled Article",
      slug,
      date: fm.date || "2026-01-01",
      updatedAt: fm.updatedAt || fm.date || "2026-01-01",
      category: fm.category || "Mahabalipuram Heritage",
      excerpt: fm.excerpt || "",
      coverImage: fm.coverImage || "/images/editorial/mahabalipuram-shore.webp",
      coverAlt: fm.coverAlt || fm.title || "Ancient Art Gallery Journal",
      seoTitle: fm.seoTitle || fm.title || "Journal | Ancient Art Gallery",
      metaDescription: fm.metaDescription || fm.excerpt || "",
      editorialStatus: fm.editorialStatus || "draft-editorial",
      sources: Array.isArray(fm.sources) ? fm.sources : [],
      relatedCollections: Array.isArray(fm.relatedCollections)
        ? fm.relatedCollections
        : [],
      content,
      readingTimeMinutes: estimateReadingTime(content),
    } satisfies JournalArticle;
  });

  return articles.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getJournalArticleBySlug(slug: string): JournalArticle | undefined {
  return getAllJournalArticles().find((article) => article.slug === slug);
}

export function getJournalArticlesByCategory(categorySlug: string): JournalArticle[] {
  const normalized = categorySlug.toLowerCase();
  return getAllJournalArticles().filter(
    (article) => slugifyCategory(article.category) === normalized
  );
}

export function getAllJournalCategories(): Array<{
  name: string;
  slug: string;
  count: number;
}> {
  const articles = getAllJournalArticles();
  const counts = new Map<string, { name: string; count: number }>();

  for (const cat of JOURNAL_CATEGORIES) {
    counts.set(slugifyCategory(cat), { name: cat, count: 0 });
  }

  for (const article of articles) {
    const key = slugifyCategory(article.category);
    const existing = counts.get(key);
    if (existing) {
      existing.count += 1;
    } else {
      counts.set(key, { name: article.category, count: 1 });
    }
  }

  return Array.from(counts.entries()).map(([slug, val]) => ({
    slug,
    name: val.name,
    count: val.count,
  }));
}

export function slugifyCategory(category: string): string {
  return category
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function getRelatedJournalArticles(
  currentSlug: string,
  category: string,
  limit = 3
): JournalArticle[] {
  const all = getAllJournalArticles().filter((a) => a.slug !== currentSlug);
  const sameCategory = all.filter((a) => a.category === category);
  const others = all.filter((a) => a.category !== category);
  return [...sameCategory, ...others].slice(0, limit);
}

export function formatJournalDate(dateStr: string): string {
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
