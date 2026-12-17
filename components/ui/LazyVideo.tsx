"use client";

import { useEffect, useRef, useState } from "react";

/** The still shown until a video loads: the poster that sits next to it, e.g. pokedex.mp4 → pokedex.poster.webp. */
export function posterFor(src: string) {
  return src.replace(/\.mp4$/, ".poster.webp");
}

/**
 * A muted, looping demo that downloads only when it comes near the screen.
 * Until then it shows its first frame as a still, so the layout and the look
 * are there from the start. It pauses when scrolled away, so a long page
 * doesn't keep several videos running at once.
 */
export function LazyVideo({ src, className }: { src: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: "300px 0px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={near ? src : undefined}
      poster={posterFor(src)}
      autoPlay={near}
      loop
      muted
      playsInline
      preload="none"
      className={className}
    />
  );
}
