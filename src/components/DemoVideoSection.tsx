"use client";

import { useEffect, useRef, useState } from "react";
import type { StaticImageData } from "next/image";
import promoVideo from "../assets/Accybooks_Promo_1080p.mp4";
import { SectionLabel } from "./ui";

/* Edit the copy here. */
const LABEL = "See it in action";
const TITLE = "Watch how it works in 2 minutes";
const SUBTEXT =
  "A short walkthrough of invoicing, expenses, payroll, and taxes, from the first click to a clean set of books.";

type Props = {
  /** Optional frame shown before the file loads. */
  poster?: string | StaticImageData;
};

function posterUrl(poster: Props["poster"]) {
  if (!poster) return undefined;
  return typeof poster === "string" ? poster : poster.src;
}

/**
 * `play()` returns a promise and can also throw. Awaiting it inside try/catch
 * keeps a blocked autoplay (usually sound, before a click) out of the console.
 */
async function safePlay(video: HTMLVideoElement) {
  try {
    await video.play();
    return true;
  } catch {
    return false;
  }
}

export default function DemoVideoSection({ poster }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  /** Viewer pressed pause. Stays set until the video leaves the screen and comes back. */
  const userPausedRef = useRef(false);
  /** Marks a pause we triggered, so it is not treated as a manual pause. */
  const pausingFromObserverRef = useRef(false);
  /** The video has scrolled below the 50% line since it was last playing. */
  const hasLeftViewRef = useRef(false);
  const reducedMotionRef = useRef(false);

  const [muted, setMuted] = useState(true);
  const [paused, setPaused] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [showControls, setShowControls] = useState(false);
  const [needsGesture, setNeedsGesture] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const hoverQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    reducedMotionRef.current = motionQuery.matches;
    setReducedMotion(motionQuery.matches);
    // Phones have no hover, so the native controls stay available there.
    if (!hoverQuery.matches) setShowControls(true);

    const onMotionChange = () => {
      reducedMotionRef.current = motionQuery.matches;
      setReducedMotion(motionQuery.matches);
    };
    motionQuery.addEventListener("change", onMotionChange);

    let active = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;

        // At least half the video is on screen: resume from the current time.
        if (entry.isIntersecting) {
          const returning = hasLeftViewRef.current;
          hasLeftViewRef.current = false;
          if (returning) userPausedRef.current = false;

          // Reduced motion never autoplays. A finished video is not restarted.
          if (reducedMotionRef.current || userPausedRef.current || video.ended) return;

          void safePlay(video).then((ok) => {
            if (active && !ok) setNeedsGesture(true);
          });
          return;
        }

        // Scrolled away: pause, and remember the position for the next visit.
        hasLeftViewRef.current = true;
        if (!video.paused) {
          pausingFromObserverRef.current = true;
          video.pause();
          pausingFromObserverRef.current = false;
        }
      },
      { threshold: 0.5 },
    );

    observer.observe(video);

    return () => {
      active = false;
      observer.disconnect();
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  function handlePause() {
    setPaused(true);
    if (!pausingFromObserverRef.current) userPausedRef.current = true;
  }

  function handlePlay() {
    setPaused(false);
    setNeedsGesture(false);
  }

  function toggleMute() {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  }

  async function playFromButton() {
    const video = videoRef.current;
    if (!video) return;
    userPausedRef.current = false;
    const ok = await safePlay(video);
    setNeedsGesture(!ok);
  }

  const hoverCapable = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const showPlayButton = paused && (reducedMotion || needsGesture);

  return (
    <section
      id="demo"
      aria-labelledby="demo-video-title"
      className="bg-[linear-gradient(180deg,#e7f3fc_0%,#f4f9fd_52%,#ffffff_100%)] pb-16 pt-14 sm:pb-24 sm:pt-20"
    >
      <div className="demo-grow mx-auto px-2">
        <header className="mx-auto max-w-2xl text-center">
          <SectionLabel>{LABEL}</SectionLabel>
          <h2
            id="demo-video-title"
            data-reveal
            className="heading-xl mt-5 text-[clamp(2rem,4.2vw,3.15rem)]"
          >
            {TITLE}
          </h2>
          <p data-reveal className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-muted">
            {SUBTEXT}
          </p>
        </header>

        <div
          data-reveal
          className="relative mt-10 aspect-video overflow-hidden rounded-[20px] border border-white bg-[#d7ebf8] shadow-[0_28px_70px_-32px_rgba(12,99,180,0.7)] ring-1 ring-[#9ec9ee]"
          onMouseEnter={() => hoverCapable() && setShowControls(true)}
          onMouseLeave={() => hoverCapable() && setShowControls(false)}
          onFocus={() => setShowControls(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget) && hoverCapable()) setShowControls(false);
          }}
        >
          <video
            ref={videoRef}
            className="h-full w-full bg-[#d7ebf8] object-cover"
            src={promoVideo}
            poster={posterUrl(poster)}
            muted={muted}
            playsInline
            preload="metadata"
            loop={false}
            controls={showControls}
            aria-label="Accybooks product demo"
            onPause={handlePause}
            onPlay={handlePlay}
            onVolumeChange={() => {
              const video = videoRef.current;
              if (video) setMuted(video.muted);
            }}
          />

          {showPlayButton && (
            <button
              type="button"
              onClick={playFromButton}
              aria-label="Play demo video"
              className="absolute left-1/2 top-1/2 z-10 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-ink shadow-[0_16px_40px_-16px_rgba(12,99,180,0.7)] transition-transform hover:scale-105"
            >
              <svg viewBox="0 0 24 24" className="ml-0.5 h-7 w-7" aria-hidden="true">
                <path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor" />
              </svg>
            </button>
          )}

          <button
            type="button"
            onClick={toggleMute}
            aria-pressed={!muted}
            aria-label={muted ? "Unmute demo" : "Mute demo"}
            className="absolute right-3 top-3 z-20 grid h-9 w-9 place-items-center rounded-full bg-white/95 text-ink shadow-[0_8px_24px_-12px_rgba(15,23,42,0.5)] backdrop-blur-sm transition-transform hover:scale-105"
          >
            {muted ? <MutedIcon /> : <SoundIcon />}
          </button>
        </div>
      </div>
    </section>
  );
}

function MutedIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 5 6 9H3v6h3l5 4V5Z" />
      <path d="m16 10 4 4M20 10l-4 4" />
    </svg>
  );
}

function SoundIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 5 6 9H3v6h3l5 4V5Z" />
      <path d="M16 9a5 5 0 0 1 0 6" />
      <path d="M18.5 6.5a8.5 8.5 0 0 1 0 11" />
    </svg>
  );
}
