"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { ObjectImage } from "@/data/objects";

interface ObjectGalleryProps {
  images: ObjectImage[];
  objectTitle: string;
}

export function ObjectGallery({ images, objectTitle }: ObjectGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const safeImages = images.length > 0 ? images : [];
  const current = safeImages[selectedIndex] ?? safeImages[0];

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => (prev + 1) % safeImages.length);
  }, [safeImages.length]);

  const handlePrev = useCallback(() => {
    setSelectedIndex(
      (prev) => (prev - 1 + safeImages.length) % safeImages.length
    );
  }, [safeImages.length]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      else if (e.key === "ArrowRight") handleNext();
      else if (e.key === "ArrowLeft") handlePrev();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxOpen, handleNext, handlePrev]);

  if (!current) return null;

  return (
    <div className="space-y-4">
      {/* Main Exhibition Frame */}
      <div className="relative aspect-[4/5] max-h-[72svh] w-full overflow-hidden bg-parchment group">
        <Image
          src={current.src}
          alt={current.alt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 55vw"
          className="object-cover"
        />

        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label={`Inspect larger photograph of ${objectTitle}`}
          className="absolute bottom-4 right-4 bg-charcoal/85 backdrop-blur-sm text-ivory px-3.5 min-h-[44px] py-2 font-sans text-[10.5px] uppercase tracking-[0.18em] inline-flex items-center gap-2 opacity-90 hover:opacity-100 hover:bg-charcoal transition-all"
        >
          <Expand className="w-3.5 h-3.5" aria-hidden="true" />
          <span>View Larger</span>
        </button>

        {safeImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous object photograph"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-ivory/90 text-charcoal flex items-center justify-center sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 transition-opacity"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next object photograph"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-ivory/90 text-charcoal flex items-center justify-center sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 transition-opacity"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}
      </div>

      {current.caption && (
        <p className="text-xs text-olive tracking-wide">{current.caption}</p>
      )}

      {/* Thumbnails */}
      {safeImages.length > 1 && (
        <div
          className="grid grid-cols-3 sm:grid-cols-4 gap-3 pt-1"
          role="tablist"
          aria-label="Object photographs"
        >
          {safeImages.map((img, idx) => {
            const active = idx === selectedIndex;
            return (
              <button
                key={`${img.src}-${idx}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`View image ${idx + 1}: ${img.caption}`}
                onClick={() => setSelectedIndex(idx)}
                className={`relative aspect-[4/5] overflow-hidden bg-parchment border transition-all ${
                  active
                    ? "border-charcoal ring-1 ring-charcoal"
                    : "border-umber/20 opacity-70 hover:opacity-100"
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="150px"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${objectTitle} gallery view`}
          className="fixed inset-0 z-[100] bg-charcoal/95 text-ivory flex flex-col justify-between pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))] px-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:p-8"
        >
          <div className="flex items-center justify-between gap-4">
            <p className="font-sans text-xs uppercase tracking-[0.18em] text-sandstone truncate">
              {objectTitle} — {selectedIndex + 1} / {safeImages.length}
            </p>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close photograph viewer"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center border border-ivory/30 hover:bg-ivory hover:text-charcoal transition-colors shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative flex-1 my-4 max-w-5xl w-full mx-auto">
            <Image
              src={current.src}
              alt={current.alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>

          <div className="flex items-center justify-between gap-4 max-w-5xl w-full mx-auto">
            <p className="font-sans text-xs text-sandstone/85">{current.caption}</p>
            {safeImages.length > 1 && (
              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous photograph"
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center border border-ivory/30 hover:bg-ivory hover:text-charcoal transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next photograph"
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center border border-ivory/30 hover:bg-ivory hover:text-charcoal transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
