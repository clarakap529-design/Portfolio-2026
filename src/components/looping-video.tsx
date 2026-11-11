"use client";

import { useEffect, useRef } from "react";

type LoopingVideoProps = {
  src: string;
  poster: string;
  label: string;
  width: number;
  height: number;
  className?: string;
};

export function LoopingVideo({ src, poster, label, width, height, className }: LoopingVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (query.matches) video.pause();
      else void video.play().catch(() => {});
    };
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      aria-label={label}
      width={width}
      height={height}
      muted
      loop
      playsInline
      preload="metadata"
      className={className}
    />
  );
}
