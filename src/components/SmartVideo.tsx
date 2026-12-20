import React, { useEffect, useRef, useState } from 'react';

const FALLBACK_IMAGE = '/gallery/D6.webp';

interface SmartVideoProps {
  src: string;
  poster?: string;
  className?: string;
  style?: React.CSSProperties;
  objectPosition?: string;
  controls?: boolean;
  ariaLabel?: string;
  priority?: boolean;
}

/**
 * Performance-safe looping video player with automatic image fallback.
 * Uses IntersectionObserver to play only while visible in the viewport and pause offscreen,
 * keeping GPU/memory smooth alongside framer-motion and matter-js.
 */
export function SmartVideo({
  src,
  poster,
  className,
  style,
  objectPosition = '50% 50%',
  controls = false,
  ariaLabel,
  priority = false,
}: SmartVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  useEffect(() => {
    if (failed) return;
    const video = videoRef.current;
    if (!video || controls) return;

    const tryPlay = () => {
      const p = video.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          // Autoplay blocked or interrupted; paired poster remains visible cleanly.
        });
      }
    };

    if (typeof IntersectionObserver === 'undefined') {
      tryPlay();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            tryPlay();
          } else {
            video.pause();
          }
        }
      },
      { rootMargin: '40px 0px', threshold: 0.05 },
    );

    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [src, controls, failed]);

  if (failed) {
    return (
      <img
        src={poster || FALLBACK_IMAGE}
        alt={ariaLabel || 'DIM Studio wedding film'}
        className={className}
        onError={(e) => {
          if (e.currentTarget.src.endsWith(FALLBACK_IMAGE)) return;
          e.currentTarget.src = FALLBACK_IMAGE;
        }}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition,
          display: 'block',
          ...style,
        }}
      />
    );
  }

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster || FALLBACK_IMAGE}
      autoPlay={!controls}
      loop
      muted={!controls}
      playsInline
      controls={controls}
      preload={priority ? 'auto' : 'metadata'}
      aria-label={ariaLabel}
      onError={() => setFailed(true)}
      className={className}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition,
        display: 'block',
        transform: 'translateZ(0)',
        backfaceVisibility: 'hidden',
        ...style,
      }}
    />
  );
}
