"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

interface BackgroundAudioPlayerProps {
  src: string;
  title: string;
  artist: string;
  defaultVolume?: number;
  audioAvailable: boolean;
}

const PAUSED_STORAGE_KEY = "aag_bg_audio_paused";
const MUTED_STORAGE_KEY = "aag_bg_audio_muted";

export function BackgroundAudioPlayer({
  src,
  title,
  artist,
  defaultVolume = 0.12,
  audioAvailable,
}: BackgroundAudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const asideRef = useRef<HTMLElement | null>(null);
  const userPausedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [needsUserClick, setNeedsUserClick] = useState(false);
  const [showPendingInfo, setShowPendingInfo] = useState(false);

  useEffect(() => {
    if (!audioAvailable || !src) return;
    const audio = audioRef.current;
    if (!audio) return;

    const clampedVolume = Math.min(0.15, Math.max(0.1, defaultVolume));
    audio.volume = clampedVolume;
    audio.loop = true;

    try {
      userPausedRef.current =
        window.sessionStorage.getItem(PAUSED_STORAGE_KEY) === "1";
      const storedMuted =
        window.sessionStorage.getItem(MUTED_STORAGE_KEY) === "1";
      if (storedMuted) {
        audio.muted = true;
      }
    } catch {
      // Ignore storage access errors in restricted browsing modes.
    }

    if (userPausedRef.current) {
      return;
    }

    let cancelled = false;
    let listenersAttached = false;

    const removeInteractionListeners = () => {
      if (!listenersAttached) return;
      listenersAttached = false;
      window.removeEventListener("pointerdown", handleFirstInteraction, true);
      window.removeEventListener("keydown", handleFirstInteraction, true);
      window.removeEventListener("touchstart", handleFirstInteraction, true);
    };

    const handleFirstInteraction = (event: Event) => {
      if (cancelled || userPausedRef.current) {
        removeInteractionListeners();
        return;
      }
      if (asideRef.current?.contains(event.target as Node)) {
        return;
      }
      const el = audioRef.current;
      if (!el) return;
      el.volume = clampedVolume;
      el.play()
        .then(() => {
          if (!cancelled) {
            setIsPlaying(true);
            setNeedsUserClick(false);
            removeInteractionListeners();
          }
        })
        .catch(() => {
          // Keep awaiting a direct Play click if browser still rejects playback.
        });
    };

    const attemptAutoplay = async () => {
      try {
        await audio.play();
        if (!cancelled) {
          setIsPlaying(true);
          setNeedsUserClick(false);
        }
      } catch {
        // Browser blocked unmuted autoplay before gesture: start cleanly on first page interaction.
        if (!cancelled) {
          setIsPlaying(false);
          setNeedsUserClick(true);
          listenersAttached = true;
          window.addEventListener("pointerdown", handleFirstInteraction, {
            capture: true,
            passive: true,
          });
          window.addEventListener("keydown", handleFirstInteraction, {
            capture: true,
            passive: true,
          });
          window.addEventListener("touchstart", handleFirstInteraction, {
            capture: true,
            passive: true,
          });
        }
      }
    };

    // Defer autoplay attempt slightly so hero image and critical styles paint first.
    const startTimer = window.setTimeout(() => {
      if (!cancelled && !userPausedRef.current) {
        void attemptAutoplay();
      }
    }, 150);

    return () => {
      cancelled = true;
      window.clearTimeout(startTimer);
      removeInteractionListeners();
    };
  }, [audioAvailable, src, defaultVolume]);

  const togglePlay = useCallback(async () => {
    if (!audioAvailable) {
      setShowPendingInfo((prev) => !prev);
      return;
    }

    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      userPausedRef.current = false;
      try {
        window.sessionStorage.removeItem(PAUSED_STORAGE_KEY);
      } catch {
        // Ignore storage access errors.
      }
      try {
        audio.volume = Math.min(0.15, Math.max(0.1, defaultVolume));
        await audio.play();
        setIsPlaying(true);
        setNeedsUserClick(false);
      } catch {
        setIsPlaying(false);
        setNeedsUserClick(true);
      }
    } else {
      userPausedRef.current = true;
      try {
        window.sessionStorage.setItem(PAUSED_STORAGE_KEY, "1");
      } catch {
        // Ignore storage access errors.
      }
      audio.pause();
      setIsPlaying(false);
    }
  }, [audioAvailable, defaultVolume]);

  const toggleMute = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const nextMuted = !audio.muted;
    audio.muted = nextMuted;
    setIsMuted(nextMuted);
    try {
      if (nextMuted) {
        window.sessionStorage.setItem(MUTED_STORAGE_KEY, "1");
      } else {
        window.sessionStorage.removeItem(MUTED_STORAGE_KEY);
      }
    } catch {
      // Ignore storage access errors.
    }
  }, []);

  return (
    <aside
      ref={asideRef}
      aria-label="Gallery ambient music player"
      className="fixed z-30 bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] sm:bottom-6 sm:right-6 flex flex-col items-end gap-2 font-sans"
    >
      {audioAvailable && (
        <audio
          ref={audioRef}
          src={src}
          loop
          preload="none"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onVolumeChange={() => {
            const el = audioRef.current;
            if (el) setIsMuted(el.muted);
          }}
        />
      )}

      {!audioAvailable && showPendingInfo && (
        <div
          role="status"
          className="max-w-[260px] p-3.5 bg-charcoal text-ivory border border-sandstone/30 shadow-lg text-[11px] leading-relaxed"
        >
          <p className="uppercase tracking-[0.16em] text-sandstone font-medium mb-1">
            Ambient Track Ready
          </p>
          <p className="text-ivory/80 font-light">
            Supply a licensed audio file for{" "}
            <span className="italic">{title}</span> by {artist} at{" "}
            <code className="text-sandstone">/public{src}</code> to activate
            low-volume playback.
          </p>
        </div>
      )}

      <div className="flex items-center bg-charcoal/90 backdrop-blur-md text-ivory border border-sandstone/25 shadow-[0_6px_24px_-8px_rgba(23,21,18,0.45)]">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={
            !audioAvailable
              ? `Ambient audio status for ${title} by ${artist}`
              : isPlaying
                ? `Pause background music: ${title} by ${artist}`
                : `Play background music: ${title} by ${artist}`
          }
          title={`${title} — ${artist}`}
          className="min-h-[44px] px-3.5 py-2 flex items-center gap-2.5 text-[10.5px] uppercase tracking-[0.16em] text-ivory/90 hover:text-sandstone transition-colors"
        >
          <span className="w-5 h-5 flex items-center justify-center border border-sandstone/40 rounded-full shrink-0">
            {isPlaying ? (
              <Pause className="w-2.5 h-2.5" aria-hidden="true" />
            ) : (
              <Play className="w-2.5 h-2.5 translate-x-[0.5px]" aria-hidden="true" />
            )}
          </span>
          <span className="whitespace-nowrap">
            {!audioAvailable
              ? "Sound"
              : isPlaying
                ? "Ambient"
                : needsUserClick
                  ? "Play Sound"
                  : "Sound"}
          </span>
        </button>

        {audioAvailable && (
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute background music" : "Mute background music"}
            title={isMuted ? "Unmute" : "Mute"}
            className="min-h-[44px] w-10 flex items-center justify-center border-l border-sandstone/20 text-sandstone/85 hover:text-ivory transition-colors"
          >
            {isMuted ? (
              <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
        )}
      </div>
    </aside>
  );
}
