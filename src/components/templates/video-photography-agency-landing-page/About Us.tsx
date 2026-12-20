import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { HERO_SPOTLIGHT_VIDEO } from '../../../data/media';
import { useLanguage } from '../../../i18n/LanguageContext';

export default function Header() {
  const { t, lang } = useLanguage();
  const containerRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const bgVideoRef = useRef<HTMLVideoElement>(null);
  const fgVideoRef = useRef<HTMLVideoElement>(null);
  const hasPointerMovedRef = useRef(false);

  const [stageSize, setStageSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1440,
    height: typeof window !== 'undefined' ? window.innerHeight : 900,
  });

  const cursorX = useMotionValue(stageSize.width / 2);
  const cursorY = useMotionValue(stageSize.height / 2);

  const springConfig = { damping: 28, stiffness: 180, mass: 0.4 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  // Measure actual sticky stage box and keep initial square frame strictly centered across all viewports
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const updateCenter = () => {
      const rect = stage.getBoundingClientRect();
      const w = Math.max(rect.width, 1);
      const h = Math.max(rect.height, 1);
      setStageSize({ width: w, height: h });
      if (!hasPointerMovedRef.current) {
        cursorX.jump(w / 2);
        cursorY.jump(h / 2);
        cursorXSpring.jump(w / 2);
        cursorYSpring.jump(h / 2);
      }
    };

    updateCenter();

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(updateCenter);
      ro.observe(stage);
      window.addEventListener('resize', updateCenter);
      return () => {
        ro.disconnect();
        window.removeEventListener('resize', updateCenter);
      };
    }

    window.addEventListener('resize', updateCenter);
    return () => window.removeEventListener('resize', updateCenter);
  }, [cursorX, cursorY, cursorXSpring, cursorYSpring]);

  // Pause both VIDEO5 decoders when offscreen and keep them tightly in sync
  useEffect(() => {
    const container = containerRef.current;
    const bgVideo = bgVideoRef.current;
    const fgVideo = fgVideoRef.current;
    if (!container || !bgVideo || !fgVideo) return;

    const tryPlayBoth = () => {
      const p1 = bgVideo.play();
      const p2 = fgVideo.play();
      if (p1 && typeof p1.catch === 'function') p1.catch(() => {});
      if (p2 && typeof p2.catch === 'function') p2.catch(() => {});
    };

    const syncTime = () => {
      if (Math.abs(fgVideo.currentTime - bgVideo.currentTime) > 0.25) {
        fgVideo.currentTime = bgVideo.currentTime;
      }
    };

    bgVideo.addEventListener('timeupdate', syncTime);

    if (typeof IntersectionObserver === 'undefined') {
      tryPlayBoth();
      return () => {
        bgVideo.removeEventListener('timeupdate', syncTime);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            tryPlayBoth();
          } else {
            bgVideo.pause();
            fgVideo.pause();
          }
        }
      },
      { rootMargin: '80px 0px', threshold: 0.01 },
    );

    observer.observe(container);
    return () => {
      observer.disconnect();
      bgVideo.removeEventListener('timeupdate', syncTime);
      bgVideo.pause();
      fgVideo.pause();
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Symmetrical responsive initial square frame centered inside any viewport without clipping
  const squareSize = Math.round(
    Math.min(Math.max(Math.min(stageSize.width, stageSize.height) * 0.34, 196), 320),
  );
  const halfSquare = squareSize / 2;

  const expand = useTransform(scrollYProgress, [0.12, 0.82], [0, Math.max(stageSize.width, stageSize.height) * 1.4]);
  const elementsOpacity = useTransform(scrollYProgress, [0.15, 0.42], [1, 0]);
  const hudWidth = useTransform(scrollYProgress, [0.12, 0.82], [squareSize, squareSize + Math.max(stageSize.width, stageSize.height) * 2.8]);
  const hudHeight = useTransform(scrollYProgress, [0.12, 0.82], [squareSize, squareSize + Math.max(stageSize.width, stageSize.height) * 2.8]);

  const rulerX = useTransform(cursorXSpring, [0, Math.max(stageSize.width, 1)], [180, -180]);
  const clipPath = useMotionTemplate`inset(calc(${cursorYSpring}px - ${halfSquare}px - ${expand}px) calc(100% - (${cursorXSpring}px + ${halfSquare}px + ${expand}px)) calc(100% - (${cursorYSpring}px + ${halfSquare}px + ${expand}px)) calc(${cursorXSpring}px - ${halfSquare}px - ${expand}px))`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    hasPointerMovedRef.current = true;
    const rect = e.currentTarget.getBoundingClientRect();
    cursorX.set(e.clientX - rect.left);
    cursorY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    hasPointerMovedRef.current = false;
    cursorX.set(stageSize.width / 2);
    cursorY.set(stageSize.height / 2);
  };

  const isKa = lang === 'ka';
  const hudPad = 'clamp(16px, 3vw, 40px)';

  const CameraHUD = () => (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 15, color: '#fff' }}>
      <div style={{ position: 'absolute', top: hudPad, left: hudPad, width: 24, height: 24, borderTop: '1px solid rgba(255,255,255,0.7)', borderLeft: '1px solid rgba(255,255,255,0.7)' }} />
      <div style={{ position: 'absolute', top: hudPad, right: hudPad, width: 24, height: 24, borderTop: '1px solid rgba(255,255,255,0.7)', borderRight: '1px solid rgba(255,255,255,0.7)' }} />
      <div style={{ position: 'absolute', bottom: hudPad, left: hudPad, width: 24, height: 24, borderBottom: '1px solid rgba(255,255,255,0.7)', borderLeft: '1px solid rgba(255,255,255,0.7)' }} />
      <div style={{ position: 'absolute', bottom: hudPad, right: hudPad, width: 24, height: 24, borderBottom: '1px solid rgba(255,255,255,0.7)', borderRight: '1px solid rgba(255,255,255,0.7)' }} />
      <div className="hidden sm:block" style={{ position: 'absolute', top: '50%', left: hudPad, transform: 'translateY(-50%)', fontSize: 13, fontWeight: 600, letterSpacing: 1.5, opacity: 0.9, fontFamily: "'Parkinsans', sans-serif" }}>
        ISO 100
      </div>
      <div className="hidden sm:block" style={{ position: 'absolute', top: '50%', right: hudPad, transform: 'translateY(-50%)', fontSize: 13, fontWeight: 600, letterSpacing: 1.5, opacity: 0.9, fontFamily: "'Parkinsans', sans-serif" }}>
        4K •
      </div>
      <div className="hidden sm:block" style={{ position: 'absolute', bottom: 'clamp(156px, 20vh, 190px)', left: hudPad, fontSize: 13, fontWeight: 600, letterSpacing: 1.5, opacity: 0.9, fontFamily: "'Parkinsans', sans-serif" }}>
        1/250 <span style={{ marginLeft: 12 }}>F1.8</span>
      </div>
      <div
        style={{
          position: 'absolute',
          bottom: 24,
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
    <section
      ref={containerRef}
      className="font-studio"
      style={{ width: '100%', height: '260vh', position: 'relative' }}
    >
      <div
        ref={stageRef}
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
          {/* Blurred background looping muted VIDEO5 symmetrically scaled from center */}
          <video
            ref={bgVideoRef}
            src={HERO_SPOTLIGHT_VIDEO.src}
            poster={HERO_SPOTLIGHT_VIDEO.poster}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: HERO_SPOTLIGHT_VIDEO.objectPosition,
              transform: 'scale(1.12) translateZ(0)',
              transformOrigin: 'center center',
              filter: 'blur(22px) brightness(0.72)',
              backfaceVisibility: 'hidden',
              willChange: 'transform',
              zIndex: 1,
            }}
          />

          {/* Sharp cursor-clipped spotlight VIDEO5 layer */}
          <motion.video
            ref={fgVideoRef}
            src={HERO_SPOTLIGHT_VIDEO.src}
            poster={HERO_SPOTLIGHT_VIDEO.poster}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-label={HERO_SPOTLIGHT_VIDEO.title[lang]}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: HERO_SPOTLIGHT_VIDEO.objectPosition,
              clipPath,
              transform: 'translateZ(0)',
              backfaceVisibility: 'hidden',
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
              background: 'linear-gradient(180deg, rgba(0,0,0,0.24) 0%, rgba(0,0,0,0.08) 45%, rgba(0,0,0,0.72) 100%)',
            }}
          />

          {/* Text and Camera HUD */}
          <motion.div style={{ position: 'absolute', inset: 0, zIndex: 10, color: '#fff', opacity: elementsOpacity }}>
            <CameraHUD />
            <div
              style={{
                position: 'absolute',
                bottom: 'clamp(56px, 8.5vh, 92px)',
                left: 0,
                right: 0,
                padding: '0 clamp(24px, 6vw, 110px)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: isKa ? '12px' : '14px',
                zIndex: 30,
                textShadow: '0px 4px 24px rgba(0,0,0,0.65)',
              }}
            >
              <div
                style={{
                  fontSize: isKa ? '13px' : '14px',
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
                  fontSize: isKa ? 'clamp(22px, 3.1vw, 44px)' : 'clamp(30px, 5vw, 72px)',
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

          {/* Centered Symmetrical Moving Focus Frame */}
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
