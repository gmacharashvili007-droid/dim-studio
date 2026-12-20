import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ALL_MEDIA, GALLERY_PHOTOS } from '../../../data/media';
import Footer from './Footer';

// Build horizontal media stream using real DIM Studio photos & paired video posters
const streamItems = [...ALL_MEDIA, ...ALL_MEDIA.slice(0, 10)];
const finaleAsset = GALLERY_PHOTOS[5]; // D6.webp — iconic Georgian palace & chapel

interface GalleryProps {
  onOpenBooking: () => void;
}

export default function Gellery({ onOpenBooking }: GalleryProps) {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Pure GPU-composited horizontal scroll strip
  const stripX = useTransform(scrollYProgress, [0, 0.58], ['0vw', '-540vw']);
  const stripOpacity = useTransform(scrollYProgress, [0.56, 0.68], [1, 0]);

  // GPU-composited zoom expansion into a single full-focus frame (no layout thrashing)
  const finaleScale = useTransform(scrollYProgress, [0.52, 0.82], [0.24, 1]);
  const finaleOpacity = useTransform(scrollYProgress, [0.5, 0.58], [0, 1]);
  const finaleRadius = useTransform(scrollYProgress, [0.52, 0.82], ['32px', '0px']);

  // Smooth footer slide-up over the full-focus ending photograph
  const footerY = useTransform(scrollYProgress, [0.82, 1], ['100vh', '0vh']);

  return (
    <section
      ref={containerRef}
      style={{
        position: 'relative',
        width: '100%',
        height: '460vh',
        backgroundColor: '#000001',
      }}
    >
      <div
        style={{
          position: 'sticky',
          top: 0,
          width: '100%',
          height: '100vh',
          overflow: 'hidden',
        }}
      >
        {/* Horizontal left/right scroll-driven photo/media strip */}
        <motion.div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            x: stripX,
            opacity: stripOpacity,
            willChange: 'transform, opacity',
            zIndex: 10,
          }}
        >
          {streamItems.map((asset, i) => {
            const sizeClass = i % 3 === 0 ? 'large' : i % 3 === 1 ? 'medium' : 'small';
            const cardWidth =
              sizeClass === 'large'
                ? 'clamp(220px, 28vw, 440px)'
                : sizeClass === 'medium'
                  ? 'clamp(170px, 21vw, 310px)'
                  : 'clamp(130px, 15vw, 210px)';
            const topPercent = 10 + ((i * 19) % 58);
            const leftVw = 24 + i * 22;
            const imgSrc = asset.type === 'video' ? asset.poster || '/gallery/D1.webp' : asset.src;

            return (
              <div
                key={`${asset.id}-${i}`}
                style={{
                  position: 'absolute',
                  top: `${topPercent}%`,
                  left: `${leftVw}vw`,
                  width: cardWidth,
                  aspectRatio: '4 / 3',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
                  transform: 'translateZ(0)',
                }}
              >
                <img
                  src={imgSrc}
                  alt={asset.title.en}
                  loading="eager"
                  decoding="async"
                  onError={(e) => {
                    if (e.currentTarget.src.endsWith('/gallery/D6.webp')) return;
                    e.currentTarget.src = '/gallery/D6.webp';
                  }}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: asset.objectPosition,
                    display: 'block',
                  }}
                />
              </div>
            );
          })}
        </motion.div>

        {/* Single full-focus frame expanding smoothly into the landing page ending */}
        <motion.div
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            scale: finaleScale,
            opacity: finaleOpacity,
            borderRadius: finaleRadius,
            overflow: 'hidden',
            transformOrigin: 'center center',
            willChange: 'transform, opacity, border-radius',
            zIndex: 20,
            pointerEvents: 'none',
          }}
        >
          <img
            src={finaleAsset.src}
            alt={finaleAsset.title.en}
            decoding="async"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: finaleAsset.objectPosition,
              display: 'block',
            }}
          />
        </motion.div>

        {/* Fullscreen Footer Slide-up over the final expanded palace photograph */}
        <motion.div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            y: footerY,
            willChange: 'transform',
            zIndex: 100,
          }}
        >
          <div style={{ width: '100%', height: '100%', overflowY: 'auto' }}>
            <Footer id="contact" style={{ minHeight: '100vh' }} onOpenBooking={onOpenBooking} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
