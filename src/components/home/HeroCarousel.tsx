"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { HeroSlideConfig } from "@/config/site";

interface HeroCarouselProps {
  slides: readonly HeroSlideConfig[];
}

const SLIDE_DURATION_MS = 7000;

export function HeroCarousel({ slides }: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [failedVideos, setFailedVideos] = useState<Record<string, boolean>>({});
  const prefersReducedMotion = useReducedMotion();
  const touchStartX = useRef<number | null>(null);

  const total = slides.length;

  const goToSlide = useCallback(
    (index: number) => {
      setActiveIndex(((index % total) + total) % total);
    },
    [total]
  );

  const nextSlide = useCallback(() => {
    goToSlide(activeIndex + 1);
  }, [activeIndex, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide(activeIndex - 1);
  }, [activeIndex, goToSlide]);

  useEffect(() => {
    if (prefersReducedMotion || isPaused || total <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPaused, total]);

  // Lazily warm only the upcoming slide image so transitions stay instant without hurting initial LCP.
  useEffect(() => {
    if (total <= 1) return;
    const nextSlide = slides[(activeIndex + 1) % total];
    if (!nextSlide?.image) return;
    const timer = window.setTimeout(() => {
      const img = new window.Image();
      img.decoding = "async";
      img.src = nextSlide.image;
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [activeIndex, slides, total]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      nextSlide();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prevSlide();
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const diff = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(diff) > 48) {
      if (diff < 0) nextSlide();
      else prevSlide();
    }
  };

  const currentSlide = slides[activeIndex];
  const hasVideoFailed = Boolean(failedVideos[currentSlide.id]);
  const isGifSource = Boolean(
    currentSlide.video && /\.gif$/i.test(currentSlide.video)
  );
  const slideImage = (
    <Image
      src={currentSlide.image}
      alt={currentSlide.imageAlt}
      fill
      priority={activeIndex === 0}
      fetchPriority={activeIndex === 0 ? "high" : "auto"}
      loading="eager"
      decoding="async"
      sizes="100vw"
      className="object-cover"
    />
  );

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Ancient Art Gallery Showcase"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full h-[100svh] sm:h-[92svh] min-h-[540px] sm:min-h-[600px] max-h-[920px] bg-charcoal text-ivory overflow-hidden focus:outline-none"
    >
      {/* Background Visual Layer */}
      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          key={currentSlide.id}
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          {currentSlide.video && !prefersReducedMotion && !hasVideoFailed ? (
            <div className="relative w-full h-full">
              {slideImage}
              {isGifSource ? (
                /* Fallback img support if an animated GIF is configured */
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={currentSlide.video}
                  alt={currentSlide.imageAlt}
                  className="relative w-full h-full object-cover"
                  onError={() =>
                    setFailedVideos((prev) => ({
                      ...prev,
                      [currentSlide.id]: true,
                    }))
                  }
                />
              ) : (
                <video
                  key={currentSlide.video}
                  className="relative w-full h-full object-cover"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  poster={currentSlide.image}
                  onError={() =>
                    setFailedVideos((prev) => ({
                      ...prev,
                      [currentSlide.id]: true,
                    }))
                  }
                  aria-label={currentSlide.imageAlt}
                >
                  {currentSlide.videoWebm && (
                    <source src={currentSlide.videoWebm} type="video/webm" />
                  )}
                  <source src={currentSlide.video} type="video/mp4" />
                </video>
              )}
            </div>
          ) : (
            <motion.div
              initial={prefersReducedMotion ? false : { scale: 1.04 }}
              animate={prefersReducedMotion ? undefined : { scale: 1 }}
              transition={{ duration: 7.5, ease: "easeOut" }}
              className="relative w-full h-full"
            >
              {slideImage}
            </motion.div>
          )}

          {/* Restrained architectural vignette for legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/35 to-charcoal/45" />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/65 via-charcoal/20 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Editorial Text Overlay */}
      <div className="relative z-10 h-full gallery-container pb-[max(2.25rem,env(safe-area-inset-bottom))] sm:pb-16 lg:pb-20 pt-24 sm:pt-28 flex flex-col justify-end">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-6 sm:gap-8">
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="font-sans text-[10.5px] sm:text-[11px] uppercase tracking-[0.24em] text-sandstone font-medium mb-3 sm:mb-4">
                  {currentSlide.eyebrow}
                </p>

                {activeIndex === 0 ? (
                  <h1 className="font-serif text-[2.15rem] min-[375px]:text-[2.5rem] sm:text-5xl lg:text-[4rem] xl:text-[4.35rem] leading-[1.06] tracking-[-0.02em] text-ivory max-w-3xl">
                    {currentSlide.headline}
                  </h1>
                ) : (
                  <h2 className="font-serif text-[2.15rem] min-[375px]:text-[2.5rem] sm:text-5xl lg:text-[4rem] xl:text-[4.35rem] leading-[1.06] tracking-[-0.02em] text-ivory max-w-3xl">
                    {currentSlide.headline}
                  </h2>
                )}

                <p className="mt-4 sm:mt-5 font-sans text-sm sm:text-base lg:text-lg text-ivory/85 font-light max-w-xl leading-relaxed">
                  {currentSlide.supportingText}
                </p>

                <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-4 font-sans">
                  <Link
                    href={currentSlide.ctaHref}
                    className="group inline-flex items-center justify-center gap-3 px-6 sm:px-7 min-h-[44px] py-3 bg-ivory text-charcoal text-[11px] uppercase tracking-[0.18em] font-medium hover:bg-sandstone transition-colors duration-300"
                  >
                    <span>{currentSlide.ctaLabel}</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    href="/catalogue"
                    className="group inline-flex items-center justify-center gap-2 px-5 sm:px-6 min-h-[44px] py-3 border border-ivory/40 text-ivory text-[11px] uppercase tracking-[0.18em] font-medium hover:border-ivory hover:bg-ivory/10 transition-colors duration-300"
                  >
                    <span>Catalogue</span>
                    <span className="inline-flex transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowRight
                        className="w-3.5 h-3.5 -rotate-45"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slide Navigation Controls */}
          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-5">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous slide"
                className="w-11 h-11 border border-ivory/35 flex items-center justify-center text-ivory hover:bg-ivory hover:text-charcoal hover:border-ivory transition-colors duration-300"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next slide"
                className="w-11 h-11 border border-ivory/35 flex items-center justify-center text-ivory hover:bg-ivory hover:text-charcoal hover:border-ivory transition-colors duration-300"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Indicators */}
            <div
              className="flex items-center gap-3"
              role="tablist"
              aria-label="Hero slide selection"
            >
              {slides.map((slide, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`View slide ${idx + 1}: ${slide.headline}`}
                    onClick={() => goToSlide(idx)}
                    className="group py-2 flex items-center gap-2"
                  >
                    <span className="text-[10px] tracking-[0.2em] text-ivory/70 group-hover:text-ivory">
                      0{idx + 1}
                    </span>
                    <span
                      className={`block h-[2px] transition-all duration-500 ${
                        isSelected
                          ? "w-10 bg-ivory"
                          : "w-4 bg-ivory/35 group-hover:bg-ivory/65"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
