"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { siteConfig } from "@/config/site";

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const mobileOpen = openForPath === pathname;
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenForPath(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const isTransparent = isHome && !scrolled && !mobileOpen;

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 pt-[env(safe-area-inset-top)] transition-all duration-500 ${
          isTransparent
            ? "bg-gradient-to-b from-charcoal/75 via-charcoal/40 to-transparent text-ivory border-b border-ivory/10"
            : "bg-ivory/95 backdrop-blur-md text-charcoal border-b border-umber/15 shadow-[0_2px_20px_-10px_rgba(33,31,27,0.12)]"
        }`}
      >
        <div className="gallery-container h-[72px] sm:h-20 flex items-center justify-between gap-4 xl:gap-8">
          {/* Brand Wordmark (Noto Serif Display for logo text, Montserrat for location caption) */}
          <Link
            href="/"
            className="group flex flex-col leading-none shrink-0 min-w-0"
            aria-label={`${siteConfig.brandName} — Home`}
          >
            <span className="font-serif text-[1.1rem] min-[375px]:text-xl sm:text-[1.35rem] tracking-[0.03em] uppercase whitespace-nowrap transition-opacity group-hover:opacity-80">
              {siteConfig.brandName}
            </span>
            <span
              className={`font-sans text-[8.5px] sm:text-[9.5px] uppercase tracking-[0.18em] sm:tracking-[0.22em] mt-1 whitespace-nowrap transition-colors ${
                isTransparent ? "text-sandstone/90" : "text-olive"
              }`}
            >
              {siteConfig.legalEntity} · Mahabalipuram
            </span>
          </Link>

          {/* Desktop Single-Line Navigation (Montserrat) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-3.5 xl:gap-6 2xl:gap-8 font-sans"
          >
            {siteConfig.navigation.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative font-sans text-[10.5px] xl:text-[11px] uppercase tracking-[0.11em] xl:tracking-[0.15em] font-medium py-1.5 whitespace-nowrap shrink-0 transition-colors duration-300 ${
                    isTransparent
                      ? active
                        ? "text-ivory"
                        : "text-ivory/80 hover:text-ivory"
                      : active
                        ? "text-charcoal"
                        : "text-charcoal/70 hover:text-charcoal"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-px transition-transform duration-300 origin-left ${
                      isTransparent ? "bg-sandstone" : "bg-bronze"
                    } ${active ? "scale-x-100" : "scale-x-0"}`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Catalogue CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href={siteConfig.primaryCta.href}
              className={`group hidden sm:inline-flex items-center justify-center gap-2 px-4 xl:px-5 py-2.5 min-h-[40px] font-sans text-[10.5px] xl:text-[11px] uppercase tracking-[0.16em] font-medium border whitespace-nowrap shrink-0 transition-all duration-300 ${
                isTransparent
                  ? "border-ivory/50 text-ivory hover:bg-ivory hover:text-charcoal hover:border-ivory"
                  : "border-umber/40 text-charcoal hover:bg-charcoal hover:text-ivory hover:border-charcoal"
              }`}
            >
              <span>{siteConfig.primaryCta.label}</span>
              <span className="inline-flex transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowRight className="w-3.5 h-3.5 -rotate-45" aria-hidden="true" />
              </span>
            </Link>

            <button
              type="button"
              onClick={() =>
                setOpenForPath((prev) => (prev === pathname ? null : pathname))
              }
              aria-expanded={mobileOpen}
              aria-controls="mobile-gallery-nav"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className={`lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center -mr-2 transition-colors ${
                isTransparent ? "text-ivory" : "text-charcoal"
              }`}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Editorial Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-gallery-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-charcoal text-ivory pt-[calc(72px+env(safe-area-inset-top)+1rem)] pb-[max(2.5rem,env(safe-area-inset-bottom))] px-[max(1.5rem,env(safe-area-inset-left))] pr-[max(1.5rem,env(safe-area-inset-right))] sm:px-10 flex flex-col justify-between overflow-y-auto lg:hidden"
          >
            <nav
              aria-label="Mobile Primary Navigation"
              className="flex flex-col divide-y divide-sandstone/15 font-sans"
            >
              {siteConfig.navigation.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenForPath(null)}
                    className={`min-h-[54px] py-3.5 flex items-center justify-between font-sans text-sm sm:text-base uppercase tracking-[0.18em] font-medium transition-colors ${
                      active ? "text-sandstone" : "text-ivory hover:text-sandstone"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-sandstone/60">
                      {active ? "Current" : "Explore"}
                    </span>
                  </Link>
                );
              })}
            </nav>

            <div className="pt-8 border-t border-sandstone/20 space-y-6">
              <Link
                href={siteConfig.primaryCta.href}
                onClick={() => setOpenForPath(null)}
                className="group flex w-full min-h-[48px] items-center justify-center gap-2.5 px-6 py-3.5 border border-sandstone/60 font-sans text-xs uppercase tracking-[0.2em] font-medium text-ivory hover:bg-ivory hover:text-charcoal transition-colors"
              >
                <span>{siteConfig.primaryCta.label}</span>
                <span className="inline-flex transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowRight className="w-3.5 h-3.5 -rotate-45" aria-hidden="true" />
                </span>
              </Link>

              <div className="font-sans text-xs text-sandstone/80 leading-relaxed space-y-1">
                <p className="uppercase tracking-[0.2em] text-[10px] text-bronze">
                  {siteConfig.legalEntity}
                </p>
                <p>{siteConfig.address.formatted}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
