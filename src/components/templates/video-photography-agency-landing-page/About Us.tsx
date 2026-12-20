import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { HERO_SPOTLIGHT_IMAGE } from '../../../data/media';
import { useLanguage } from '../../../i18n/LanguageContext';

export default function Header() {
  const { t, lang } = useLanguage();
  const [dimensions, setDimensions] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1600,
    height: typeof window !== 'undefined' ? window.innerHeight : 900,
  });

  useEffect(() => {
    const handleResize = () =>
      setDimensions({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const cursorX = useMotionValue(typeof window !== 'undefined' ? window.innerWidth / 2 : 800);
  const cursorY = useMotionValue(typeof window !== 'undefined' ? window.innerHeight / 2 : 500);

  const springConfig = { damping: 25, stiffness: 120 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const expand = useTransform(scrollYProgress, [0.15, 0.8], [0, 3000]);
  const elementsOpacity = useTransform(scrollYProgress, [0.15, 0.42], [1, 0]);
  const hudWidth = useTransform(scrollYProgress, [0.15, 0.8], [340, 6340]);
  const hudHeight = useTransform(scrollYProgress, [0.15, 0.8], [260, 6260]);

  const rulerX = useTransform(cursorXSpring, [0, Math.max(dimensions.width, 1)], [200, -200]);
  const clipPath = useMotionTemplate`inset(calc(${cursorYSpring}px - 130px - ${expand}px) calc(100% - (${cursorXSpring}px + 170px + ${expand}px)) calc(100% - (${cursorYSpring}px + 130px + ${expand}px)) calc(${cursorXSpring}px - 170px - ${expand}px))`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    cursorX.set(e.clientX - rect.left);
    cursorY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    cursorX.set(dimensions.width / 2);
    cursorY.set(dimensions.height / 2);
  };

  const isKa = lang === 'ka';

  const CameraHUD = () => (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 15, color: '#fff' }}>
      <div style={{ position: 'absolute', top: 40, left: 40, width: 24, height: 24, borderTop: '1px solid rgba(255,255,255,0.7)', borderLeft: '1px solid rgba(255,255,255,0.7)' }} />
      <div style={{ position: 'absolute', top: 40, right: 40, width: 24, height: 24, borderTop: '1px solid rgba(255,255,255,0.7)', borderRight: '1px solid rgba(255,255,255,0.7)' }} />
      <div style={{ position: 'absolute', bottom: 40, left: 40, width: 24, height: 24, borderBottom: '1px solid rgba(255,255,255,0.7)', borderLeft: '1px solid rgba(255,255,255,0.7)' }} />
      <div style={{ position: 'absolute', bottom: 40, right: 40, width: 24, height: 24, borderBottom: '1px solid rgba(255,255,255,0.7)', borderRight: '1px solid rgba(255,255,255,0.7)' }} />
      <div style={{ position: 'absolute', top: '50%', left: 40, transform: 'translateY(-50%)', fontSize: 13, fontWeight: 600, letterSpacing: 1.5, opacity: 0.9, fontFamily: "'Parkinsans', sans-serif" }}>
        ISO 100
      </div>
      <div style={{ position: 'absolute', top: '50%', right: 40, transform: 'translateY(-50%)', fontSize: 13, fontWeight: 600, letterSpacing: 1.5, opacity: 0.9, fontFamily: "'Parkinsans', sans-serif" }}>
        4K •
      </div>
      <div style={{ position: 'absolute', bottom: 120, left: 40, fontSize: 13, fontWeight: 600, letterSpacing: 1.5, opacity: 0.9, fontFamily: "'Parkinsans', sans-serif" }}>
        1/250 <span style={{ marginLeft: 12 }}>F1.8</span>
      </div>
      <div
        style={{
          position: 'absolute',
          bottom: 30,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '80%',
          maxWidth: '800px',
          height: 15,
          overflow: 'hidden',
          opacity: 0.5,
          maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
        }}
      >
        <motion.div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            width: '200%',
            marginLeft: '-50%',
            height: '100%',
            x: rulerX,
          }}
        >
          {Array.from({ length: 121 }).map((_, i) => (
            <div
              key={i}
              style={{
                width: 1,
                height: i % 10 === 0 ? 12 : i % 5 === 0 ? 8 : 4,
                background: i === 60 ? '#fe3233' : '#fff',
              }}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );

  return (
    <section ref={containerRef} className="font-studio" style={{ width: '100%', height: '300vh', position: 'relative' }}>
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          width: '100%',
          height: '100vh',
          backgroundColor: '#010001',
          position: 'sticky',
          top: 0,
          overflow: 'hidden',
        }}
      >
        <div style={{ position: 'absolute', inset: 0, zIndex: 20, pointerEvents: 'none' }}>
          {/* Blurred background photo from gallery */}
          <img
            src={HERO_SPOTLIGHT_IMAGE.src}
            alt=""
            aria-hidden="true"
            decoding="async"
            style={{
              position: 'absolute',
              inset: -40,
              width: 'calc(100% + 80px)',
              height: 'calc(100% + 80px)',
              objectFit: 'cover',
              objectPosition: HERO_SPOTLIGHT_IMAGE.objectPosition,
              filter: 'blur(22px) brightness(0.75)',
              zIndex: 1,
            }}
          />

          {/* Sharp cursor-clipped spotlight layer */}
          <motion.img
            src={HERO_SPOTLIGHT_IMAGE.src}
            alt={HERO_SPOTLIGHT_IMAGE.title[lang]}
            decoding="async"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: HERO_SPOTLIGHT_IMAGE.objectPosition,
              clipPath,
              zIndex: 2,
              willChange: 'clip-path',
            }}
          />

          {/* Subtle dark vignette for readable foreground typography */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              zIndex: 3,
              background: 'linear-gradient(180deg, rgba(0,0,0,0.22) 0%, rgba(0,0,0,0.08) 45%, rgba(0,0,0,0.68) 100%)',
            }}
          />

          {/* Text and Camera HUD */}
          <motion.div style={{ position: 'absolute', inset: 0, zIndex: 10, color: '#fff', opacity: elementsOpacity }}>
            <CameraHUD />
            <div
              style={{
                position: 'absolute',
                bottom: '92px',
                left: 0,
                right: 0,
                padding: '0 24px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: isKa ? '14px' : '16px',
                zIndex: 30,
                textShadow: '0px 4px 24px rgba(0,0,0,0.65)',
              }}
            >
              <div
                style={{
                  fontSize: isKa ? '13px' : '15px',
                  letterSpacing: isKa ? '0.06em' : '2px',
                  textTransform: isKa ? 'none' : 'uppercase',
                  fontWeight: 500,
                  opacity: 0.92,
                  textAlign: 'center',
                  lineHeight: 1.45,
                }}
              >
                {t.viewfinder.eyebrow}
              </div>
              <h1
                className="dim-text-safe"
                style={{
                  fontWeight: 500,
                  fontSize: isKa ? 'clamp(25px, 3.6vw, 48px)' : 'clamp(36px, 5vw, 72px)',
                  lineHeight: isKa ? 1.24 : 1.16,
                  margin: 0,
                  textAlign: 'center',
                  maxWidth: '1220px',
                }}
              >
                {t.viewfinder.headline}
              </h1>
            </div>
          </motion.div>

          {/* Moving Focus Frame */}
          <motion.div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              x: cursorXSpring,
              y: cursorYSpring,
              width: hudWidth,
              height: hudHeight,
              translateX: '-50%',
              translateY: '-50%',
              pointerEvents: 'none',
              zIndex: 20,
            }}
          >
            <div style={{ position: 'absolute', top: 0, left: 0, width: 16, height: 16, borderTop: '2px solid #fff', borderLeft: '2px solid #fff' }} />
            <div style={{ position: 'absolute', top: 0, right: 0, width: 16, height: 16, borderTop: '2px solid #fff', borderRight: '2px solid #fff' }} />
            <div style={{ position: 'absolute', bottom: 0, left: 0, width: 16, height: 16, borderBottom: '2px solid #fff', borderLeft: '2px solid #fff' }} />
            <div style={{ position: 'absolute', bottom: 0, right: 0, width: 16, height: 16, borderBottom: '2px solid #fff', borderRight: '2px solid #fff' }} />
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}>
              <div style={{ position: 'absolute', width: 24, height: 1.5, background: '#fff', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} />
              <div style={{ position: 'absolute', width: 1.5, height: 24, background: '#fff', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
