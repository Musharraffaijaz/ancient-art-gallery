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

export function BackgroundAudioPlayer({
  src,
  title,
  artist,
  defaultVolume = 0.12,
  audioAvailable,
}: BackgroundAudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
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

    let cancelled = false;

    const attemptAutoplay = async () => {
      try {
        await audio.play();
        if (!cancelled) {
          setIsPlaying(true);
          setNeedsUserClick(false);
        }
      } catch {
        // Browser autoplay policy blocked unmuted playback; let user start cleanly in one click.
        if (!cancelled) {
          setIsPlaying(false);
          setNeedsUserClick(true);
        }
      }
    };

    attemptAutoplay();

    return () => {
      cancelled = true;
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
  }, []);

  return (
    <aside
      aria-label="Gallery ambient music player"
      className="fixed z-30 bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] sm:bottom-6 sm:right-6 flex flex-col items-end gap-2 font-sans"
    >
      {audioAvailable && (
        <audio
          ref={audioRef}
          src={src}
          loop
          preload="metadata"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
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
