"use client";

import { useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "motion/react";

interface VideoHeroProps {
  videoSrc?: string;
  videoWebmSrc?: string;
  posterSrc: string;
  posterAlt: string;
  eyebrow: string;
  headline: string;
  description?: string;
}

export function VideoHero({
  videoSrc,
  videoWebmSrc,
  posterSrc,
  posterAlt,
  eyebrow,
  headline,
  description,
}: VideoHeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const [videoError, setVideoError] = useState(false);

  return (
    <section className="relative w-full h-[52svh] min-h-[340px] sm:min-h-[420px] max-h-[600px] bg-charcoal text-ivory overflow-hidden flex items-end">
      <Image
        src={posterSrc}
        alt={posterAlt}
        fill
        priority
        fetchPriority="high"
        decoding="async"
        sizes="100vw"
        className="object-cover"
      />
      {videoSrc && !prefersReducedMotion && !videoError && (
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster={posterSrc}
          onError={() => setVideoError(true)}
          aria-label={posterAlt}
        >
          <source src={videoSrc} type="video/mp4" />
          {videoWebmSrc && <source src={videoWebmSrc} type="video/webm" />}
        </video>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/40 to-charcoal/25" />

      <div className="relative z-10 gallery-container pb-10 sm:pb-16">
        <p className="font-sans text-[10.5px] sm:text-[11px] uppercase tracking-[0.22em] text-sandstone mb-3">
          {eyebrow}
        </p>
        <h2 className="font-serif text-3xl sm:text-5xl leading-[1.1] max-w-3xl text-ivory">
          {headline}
        </h2>
        {description && (
          <p className="mt-4 font-sans text-sm sm:text-base text-ivory/80 font-light max-w-xl leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
