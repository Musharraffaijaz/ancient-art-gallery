import Link from "next/link";
import { ArrowUpRight, Download, FileText } from "lucide-react";
import { siteConfig } from "@/config/site";

interface CatalogueButtonProps {
  collectionTitle?: string;
  collectionPdfUrl?: string;
  variant?: "primary" | "outline" | "dark";
  showDownload?: boolean;
  className?: string;
}

export function CatalogueButton({
  collectionTitle,
  collectionPdfUrl,
  variant = "outline",
  showDownload = false,
  className = "",
}: CatalogueButtonProps) {
  const pdfUrl = collectionPdfUrl || siteConfig.catalogue.mainPdfUrl;
  const hasRealPdf = Boolean(pdfUrl && pdfUrl.trim().length > 0);

  const baseStyles =
    "group inline-flex items-center justify-center gap-2.5 px-6 min-h-[44px] py-3 font-sans text-[11px] uppercase tracking-[0.17em] font-medium transition-colors duration-300 whitespace-nowrap";

  const variantStyles = {
    primary:
      "bg-charcoal text-ivory hover:bg-umber border border-charcoal hover:border-umber",
    outline:
      "border border-umber/40 text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-ivory",
    dark: "border border-sandstone/40 text-ivory hover:border-ivory hover:bg-ivory hover:text-charcoal",
  }[variant];

  if (hasRealPdf) {
    return (
      <div className={`inline-flex flex-wrap items-center gap-3 ${className}`}>
        <a
          href={pdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${baseStyles} ${variantStyles}`}
        >
          <FileText className="w-3.5 h-3.5" aria-hidden="true" />
          <span>View PDF Catalogue</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
        {showDownload && (
          <a
            href={pdfUrl}
            download
            className="inline-flex items-center gap-2 px-4 py-3.5 text-xs uppercase tracking-[0.16em] text-umber hover:text-charcoal border border-umber/25 hover:border-umber transition-colors"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Download</span>
          </a>
        )}
      </div>
    );
  }

  const query = collectionTitle
    ? `/catalogue?collection=${encodeURIComponent(collectionTitle)}`
    : "/catalogue";

  return (
    <Link href={query} className={`${baseStyles} ${variantStyles} ${className}`}>
      <FileText className="w-3.5 h-3.5" aria-hidden="true" />
      <span>Request Our Catalogue</span>
    </Link>
  );
}
