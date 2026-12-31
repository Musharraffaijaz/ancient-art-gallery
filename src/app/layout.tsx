import fs from "fs";
import path from "path";
import type { Metadata, Viewport } from "next";
import { Montserrat, Noto_Serif_Display } from "next/font/google";
import { siteConfig } from "@/config/site";
import { buildArtGalleryJsonLd } from "@/lib/seo";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { BackgroundAudioPlayer } from "@/components/layout/BackgroundAudioPlayer";
import "./globals.css";

const notoSerifDisplay = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-noto-serif",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-montserrat",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#F4F0E8",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.brandName} | Indian Heritage Art & Curated Objects — Mahabalipuram`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description:
    "Ancient Art Gallery (Baba Enterprises), based on Othavadai Street, Mahabalipuram, Tamil Nadu, India, presents curated Indian heritage sculptural and decorative objects for international collectors, designers and trade partners.",
  keywords: [
    "Ancient Art Gallery Mahabalipuram",
    "Art gallery in Mahabalipuram",
    "Indian art and sculpture in Mahabalipuram",
    "Mahabalipuram heritage and craftsmanship",
    "Indian decorative art",
    "Baba Enterprises Mahabalipuram",
  ],
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: `${siteConfig.brandName} — ${siteConfig.legalEntity}`,
  },
};

function isAudioAssetAvailable(src: string): boolean {
  if (!src) return false;
  if (src.startsWith("http://") || src.startsWith("https://")) return true;
  if (src.startsWith("/")) {
    const filePath = path.join(process.cwd(), "public", src.slice(1));
    return fs.existsSync(filePath);
  }
  return false;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gallerySchema = buildArtGalleryJsonLd();
  const audioAvailable = isAudioAssetAvailable(siteConfig.audio.src);

  return (
    <html
      lang="en-GB"
      className={`${notoSerifDisplay.variable} ${montserrat.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-ivory text-charcoal font-sans selection:bg-sandstone selection:text-charcoal">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-charcoal focus:text-ivory focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-widest"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(gallerySchema) }}
        />
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <BackgroundAudioPlayer
          src={siteConfig.audio.src}
          title={siteConfig.audio.title}
          artist={siteConfig.audio.artist}
          defaultVolume={siteConfig.audio.defaultVolume}
          audioAvailable={audioAvailable}
        />
      </body>
    </html>
  );
}
