import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ALL_MEDIA, GALLERY_PHOTOS } from '../../../data/media';
import Footer from './Footer';

// Build 32-card horizontal stream using real DIM Studio photos & paired video posters (ending on D6.webp iconic palace shot)
const streamItems = [
  ...ALL_MEDIA,
  ...ALL_MEDIA,
  GALLERY_PHOTOS[0],
  GALLERY_PHOTOS[5],
];

interface GalleryProps {
  onOpenBooking: () => void;
}

export default function Gellery({ onOpenBooking }: GalleryProps) {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const x = useTransform(scrollYProgress, [0, 0.6, 1], ['0vw', '-750vw', '-750vw']);

  const lastIndex = streamItems.length - 1;
  const lastBaseWidth = 15;
  const lastBaseHeight = 25;
  const lastBaseTop = 5 + ((lastIndex * 17) % 75);
  const lastBaseLeft = 50 + lastIndex * 25;

  const lastWidth = useTransform(scrollYProgress, [0.7, 0.85], [`${lastBaseWidth}vw`, '100vw']);
  const lastHeight = useTransform(scrollYProgress, [0.7, 0.85], [`${lastBaseHeight}vh`, '100vh']);
  const lastTop = useTransform(scrollYProgress, [0.7, 0.85], [`${lastBaseTop}%`, '0%']);
  const lastLeft = useTransform(scrollYProgress, [0.7, 0.85], [`${lastBaseLeft}vw`, '750vw']);
  const lastZIndex = useTransform(scrollYProgress, [0.7, 0.71], [1, 50]);
  const lastBorderRadius = useTransform(scrollYProgress, [0.7, 0.85], ['10px', '0px']);

  const footerY = useTransform(scrollYProgress, [0.85, 1], ['100vh', '0vh']);

  return (
    <section
      ref={containerRef}
      style={{
        position: 'relative',
        width: '100%',
        height: '600vh',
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
        {/* Horizontal scattered stream */}
        <motion.div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            x,
          }}
        >
          {streamItems.map((asset, i) => {
            const isLast = i === lastIndex;
            const sizeType = i % 3 === 0 ? 'large' : i % 3 === 1 ? 'medium' : 'small';
            const width = sizeType === 'large' ? 450 : sizeType === 'medium' ? 300 : 180;
            const topPercent = 5 + ((i * 17) % 75);
            const leftVw = 50 + i * 25;
            const imgSrc = asset.type === 'video' ? asset.poster || '/gallery/D1.webp' : asset.src;

            return (
              <motion.div
                key={`${asset.id}-${i}`}
                style={{
                  position: 'absolute',
                  top: isLast ? lastTop : `${topPercent}%`,
                  left: isLast ? lastLeft : `${leftVw}vw`,
                  width: isLast ? lastWidth : `${width}px`,
                  height: isLast ? lastHeight : `${width * 0.7}px`,
                  zIndex: isLast ? lastZIndex : 1,
                  borderRadius: isLast ? lastBorderRadius : '10px',
                  overflow: 'hidden',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.55)',
                  willChange: isLast ? 'transform, width, height, top, left, border-radius' : undefined,
                }}
              >
                <img
                  src={imgSrc}
                  alt={asset.title.en}
                  loading="lazy"
                  decoding="async"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: asset.objectPosition,
                    display: 'block',
                  }}
                />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Fullscreen Footer Slide-up over the final expanded palace photograph */}
        <motion.div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            y: footerY,
            zIndex: 100,
          }}
        >
          <div style={{ width: '100%', height: '100%', overflowY: 'auto' }}>
            <Footer style={{ minHeight: '100vh' }} onOpenBooking={onOpenBooking} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
