import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export function buildCanonicalUrl(pathname: string): string {
  const base = siteConfig.siteUrl.replace(/\/$/, "");
  const cleanPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  if (cleanPath === "/") return `${base}/`;
  const withTrailingSlash = cleanPath.endsWith("/")
    ? cleanPath
    : `${cleanPath}/`;
  return `${base}${withTrailingSlash}`;
}

export function buildPageMetadata({
  title,
  description,
  pathname,
  image = "/images/hero/slide-1-heritage.webp",
  type = "website",
}: {
  title: string;
  description: string;
  pathname: string;
  image?: string;
  type?: "website" | "article";
}): Metadata {
  const canonical = buildCanonicalUrl(pathname);
  const absoluteImage = image.startsWith("http")
    ? image
    : `${siteConfig.siteUrl.replace(/\/$/, "")}${image}`;

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: `${siteConfig.brandName} — ${siteConfig.legalEntity}`,
      type,
      locale: "en_GB",
      images: [
        {
          url: absoluteImage,
          width: 1600,
          height: 900,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteImage],
    },
  };
}

/**
 * Generates ArtGallery JSON-LD using ONLY verified, factual details.
 * Intentionally omits openingHours, geo coordinates, aggregateRating or unverified phone/email.
 */
export function buildArtGalleryJsonLd() {
  const sameAs = Object.values(siteConfig.social).filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "ArtGallery",
    name: siteConfig.brandName,
    alternateName: siteConfig.legalEntity,
    description:
      "Curated Indian heritage art, sculptural objects, decorative arts and regional craftsmanship presented from Mahabalipuram, Tamil Nadu, India.",
    url: siteConfig.siteUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.town,
      addressRegion: siteConfig.address.state,
      addressCountry: "IN",
    },
    ...(siteConfig.contact.email ? { email: siteConfig.contact.email } : {}),
    ...(siteConfig.contact.phone ? { telephone: siteConfig.contact.phone } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; pathname: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: buildCanonicalUrl(item.pathname),
    })),
  };
}

export function buildArticleJsonLd({
  title,
  description,
  pathname,
  image,
  datePublished,
  dateModified,
  category,
}: {
  title: string;
  description: string;
  pathname: string;
  image: string;
  datePublished: string;
  dateModified?: string;
  category: string;
}) {
  const absoluteImage = image.startsWith("http")
    ? image
    : `${siteConfig.siteUrl.replace(/\/$/, "")}${image}`;

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    image: [absoluteImage],
    datePublished,
    dateModified: dateModified || datePublished,
    articleSection: category,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": buildCanonicalUrl(pathname),
    },
    author: {
      "@type": "Organization",
      name: `${siteConfig.brandName} Editorial`,
    },
    publisher: {
      "@type": "Organization",
      name: `${siteConfig.brandName} — ${siteConfig.legalEntity}`,
    },
  };
}
