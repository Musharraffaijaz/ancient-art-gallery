import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { buildBreadcrumbJsonLd } from "@/lib/seo";

export interface BreadcrumbItem {
  name: string;
  pathname: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  theme?: "light" | "dark";
}

export function Breadcrumbs({ items, theme = "light" }: BreadcrumbsProps) {
  const schema = buildBreadcrumbJsonLd(items);
  const textColor =
    theme === "dark" ? "text-sandstone/75" : "text-olive";
  const activeColor =
    theme === "dark" ? "text-ivory" : "text-charcoal";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <nav aria-label="Breadcrumb" className={`text-[11px] uppercase tracking-[0.2em] ${textColor}`}>
        <ol className="flex flex-wrap items-center gap-2">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <li key={item.pathname} className="inline-flex items-center gap-2">
                {index > 0 && (
                  <ChevronRight className="w-3 h-3 opacity-50" aria-hidden="true" />
                )}
                {isLast ? (
                  <span aria-current="page" className={activeColor}>
                    {item.name}
                  </span>
                ) : (
                  <Link
                    href={item.pathname}
                    className="hover:text-bronze transition-colors"
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
