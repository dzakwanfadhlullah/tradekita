"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import styles from "./ascii-hero-background.module.css";

const VIDEO_SOURCE = "/images/hero/ascii-hero-motion.mp4";
const POSTER_SOURCE = "/images/hero/ascii-hero-poster.webp";

type ConnectionNavigator = Navigator & {
  connection?: {
    saveData?: boolean;
  };
};

export function AsciiHeroBackground({
  className,
}: {
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const saveData = (navigator as ConnectionNavigator).connection?.saveData;

    const syncPlayback = () => {
      if (reducedMotion.matches || saveData) {
        video.pause();
        return;
      }

      void video.play().catch(() => {
        // The poster remains visible if a browser blocks background autoplay.
      });
    };

    syncPlayback();
    reducedMotion.addEventListener("change", syncPlayback);

    return () => {
      reducedMotion.removeEventListener("change", syncPlayback);
    };
  }, []);

  return (
    <div className={cn(styles.root, className)} aria-hidden="true">
      <img
        className={styles.poster}
        src={POSTER_SOURCE}
        alt=""
        width={1280}
        height={720}
        decoding="async"
        fetchPriority="high"
      />
      <video
        ref={videoRef}
        className={styles.video}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster={POSTER_SOURCE}
        tabIndex={-1}
        disablePictureInPicture
      >
        <source src={VIDEO_SOURCE} type="video/mp4" />
      </video>
      <div className={styles.tone} />
      <div className={styles.copyVeil} />
      <div className={styles.edgeFade} />
    </div>
  );
}
