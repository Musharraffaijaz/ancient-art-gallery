import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { collections } from "@/data/collections";
import { galleryObjects } from "@/data/objects";
import {
  getAllJournalArticles,
  getAllJournalCategories,
} from "@/lib/journal";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, "");
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/collections`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/our-story`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/heritage-craft`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/journal`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/trade`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/catalogue`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const collectionRoutes: MetadataRoute.Sitemap = collections.map((col) => ({
    url: `${baseUrl}/collections/${col.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const objectRoutes: MetadataRoute.Sitemap = galleryObjects.map((obj) => ({
    url: `${baseUrl}/collections/${obj.collectionSlug}/${obj.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const journalCategories: MetadataRoute.Sitemap = getAllJournalCategories().map(
    (cat) => ({
      url: `${baseUrl}/journal/category/${cat.slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    })
  );

  const journalArticles: MetadataRoute.Sitemap = getAllJournalArticles().map(
    (article) => ({
      url: `${baseUrl}/journal/${article.slug}`,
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
