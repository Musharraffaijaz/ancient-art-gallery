import type { MetadataRoute } from "next";
import { buildCanonicalUrl } from "@/lib/seo";
import { collections } from "@/data/collections";
import { galleryObjects } from "@/data/objects";
import {
  getAllJournalArticles,
  getAllJournalCategories,
} from "@/lib/journal";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: buildCanonicalUrl("/"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: buildCanonicalUrl("/collections"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: buildCanonicalUrl("/our-story"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: buildCanonicalUrl("/heritage-craft"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: buildCanonicalUrl("/journal"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: buildCanonicalUrl("/trade"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: buildCanonicalUrl("/catalogue"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: buildCanonicalUrl("/contact"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: buildCanonicalUrl("/privacy-policy"),
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: buildCanonicalUrl("/terms"),
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const collectionRoutes: MetadataRoute.Sitemap = collections.map((col) => ({
    url: buildCanonicalUrl(`/collections/${col.slug}`),
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const objectRoutes: MetadataRoute.Sitemap = galleryObjects.map((obj) => ({
    url: buildCanonicalUrl(`/collections/${obj.collectionSlug}/${obj.slug}`),
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const journalCategories: MetadataRoute.Sitemap = getAllJournalCategories().map(
    (cat) => ({
      url: buildCanonicalUrl(`/journal/category/${cat.slug}`),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    })
  );

  const journalArticles: MetadataRoute.Sitemap = getAllJournalArticles().map(
    (article) => ({
      url: buildCanonicalUrl(`/journal/${article.slug}`),
      lastModified: new Date(article.updatedAt || article.date),
      changeFrequency: "monthly",
      priority: 0.85,
    })
  );

  return [
    ...staticRoutes,
    ...collectionRoutes,
    ...objectRoutes,
    ...journalCategories,
    ...journalArticles,
  ];
}
