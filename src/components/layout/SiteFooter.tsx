import Link from "next/link";
import { siteConfig } from "@/config/site";
import { collections } from "@/data/collections";
import { getAllJournalArticles } from "@/lib/journal";

export function SiteFooter() {
  const recentArticles = getAllJournalArticles().slice(0, 4);
  const socialLinks = [
    { label: "Instagram", href: siteConfig.social.instagram },
    { label: "LinkedIn", href: siteConfig.social.linkedin },
    { label: "Pinterest", href: siteConfig.social.pinterest },
  ].filter((item) => Boolean(item.href));

  return (
    <footer className="bg-charcoal text-ivory border-t border-sandstone/15 font-sans">
      <div className="gallery-container py-16 lg:py-24 pb-[max(4.5rem,env(safe-area-inset-bottom))] lg:pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-10 pb-14 border-b border-sandstone/15">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-5">
            <div>
              <p className="font-serif text-2xl sm:text-3xl tracking-[0.03em] uppercase text-ivory">
                {siteConfig.brandName}
              </p>
              <p className="font-sans text-[10.5px] uppercase tracking-[0.22em] text-sandstone/80 mt-1.5">
                {siteConfig.legalEntity} · Mahabalipuram
              </p>
            </div>
            <p className="text-sm leading-[1.8] text-sandstone/85 max-w-sm font-light">
              An Indian heritage art house presenting curated collections of
              sculptural and decorative objects inspired by India’s architectural
              and artisanal traditions—for international collectors, galleries,
              designers and hospitality spaces.
            </p>
            <div className="pt-2 text-xs text-sandstone/80 space-y-2 leading-relaxed break-words">
              <p className="uppercase tracking-[0.2em] text-[10px] text-gold">
                Gallery Location
              </p>
              <p>{siteConfig.address.formatted}</p>
              {siteConfig.contact.email ? (
                <p>
                  Email:{" "}
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="underline decoration-sandstone/40 hover:text-ivory transition-colors"
                  >
                    {siteConfig.contact.email}
                  </a>
                </p>
              ) : (
                <p className="text-sandstone/65">
                  Direct enquiries:{" "}
                  <Link
                    href="/contact"
                    className="underline decoration-sandstone/40 hover:text-ivory transition-colors"
                  >
                    Submit via Contact Gallery
                  </Link>
                </p>
              )}
              {siteConfig.contact.phone && (
                <p>
                  Telephone:{" "}
                  <a
                    href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                    className="underline decoration-sandstone/40 hover:text-ivory transition-colors"
                  >
                    {siteConfig.contact.phone}
                  </a>
                </p>
              )}
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-sans text-[10.5px] uppercase tracking-[0.24em] text-gold">
              The House
            </h3>
            <ul className="space-y-2.5 text-sm text-sandstone/85">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-ivory transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/catalogue"
                  className="hover:text-ivory transition-colors"
                >
                  Catalogue
                </Link>
              </li>
            </ul>
          </div>

          {/* Collections Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-[10.5px] uppercase tracking-[0.24em] text-gold">
              Collections
            </h3>
            <ul className="space-y-2.5 text-sm text-sandstone/85">
              {collections.map((collection) => (
                <li key={collection.slug}>
                  <Link
                    href={`/collections/${collection.slug}`}
                    className="hover:text-ivory transition-colors"
                  >
                    {collection.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Journal Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-[10.5px] uppercase tracking-[0.24em] text-gold">
              From the Journal
            </h3>
            <ul className="space-y-3 text-sm text-sandstone/85">
              {recentArticles.map((article) => (
                <li key={article.slug}>
                  <Link
                    href={`/journal/${article.slug}`}
                    className="block hover:text-ivory transition-colors leading-snug"
                  >
                    {article.title}
                  </Link>
                </li>
              ))}
              {recentArticles.length === 0 && (
                <li>
                  <Link
                    href="/journal"
                    className="hover:text-ivory transition-colors"
                  >
                    Explore the Heritage Journal
                  </Link>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 pb-6 sm:pb-0 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-sandstone/70">
          <p>
            © {new Date().getFullYear()} {siteConfig.brandName} ({siteConfig.legalEntity}). All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ivory transition-colors uppercase tracking-[0.16em] text-[10.5px]"
              >
                {social.label}
              </a>
            ))}
            <Link href="/privacy-policy" className="hover:text-ivory transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-ivory transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
