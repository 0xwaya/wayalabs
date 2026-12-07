"use client";

import { useCallback, useSyncExternalStore } from "react";

const MARK_WIDTH = 424;
const MARK_HEIGHT = 376;
const POSTER = "/logos/wayalabs-mark-hero-poster.webp";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getReducedMotion() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getServerReducedMotion() {
  return false;
}

/**
 * Decorative hero logo animation. Plays once (no loop) and rests on its last
 * frame; the H1 carries the brand name for assistive tech.
 */
export default function HeroMark() {
  const reducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotion,
    getServerReducedMotion,
  );

  // React does not serialize `muted` into server HTML, and iOS Safari only
  // allows inline autoplay for videos that are muted when playback starts.
  const videoRef = useCallback((video: HTMLVideoElement | null) => {
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    // play() may return undefined in older engines; blocked autoplay (e.g. Low
    // Power Mode) rejects and simply leaves the final-frame poster showing.
    Promise.resolve(video.play()).catch(() => {});
  }, []);

  if (reducedMotion) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={POSTER}
        alt=""
        aria-hidden="true"
        width={MARK_WIDTH}
        height={MARK_HEIGHT}
        decoding="async"
        className="hero-mark mb-10 h-auto w-full max-w-[424px]"
      />
    );
  }

  return (
    <video
      ref={videoRef}
      autoPlay
      muted
      playsInline
      preload="auto"
      poster={POSTER}
      width={MARK_WIDTH}
      height={MARK_HEIGHT}
      aria-hidden="true"
      tabIndex={-1}
      disablePictureInPicture
      disableRemotePlayback
      className="hero-mark mb-10 h-auto w-full max-w-[424px]"
    >
      <source src="/logos/wayalabs-mark-hero.mp4" type="video/mp4" />
      <source src="/logos/wayalabs-mark-hero.webm" type="video/webm" />
    </video>
  );
}
