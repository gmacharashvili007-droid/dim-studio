import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { HELIX_CARDS, type MediaAsset } from '../../../data/media';
import { useLanguage } from '../../../i18n/LanguageContext';
import { BrandMark } from '../../BrandMark';
import { SmartVideo } from '../../SmartVideo';

const totalCards = HELIX_CARDS.length;

interface HeaderProps {
  onOpenBooking: () => void;
  onSelectMedia: (asset: MediaAsset) => void;
}

const HelixCard = ({
  card,
  index,
  globalTime,
  skewAmount,
  isMobile,
  isTablet,
  radius,
  ySpacing,
  lang,
  onSelect,
}: {
  card: MediaAsset;
  index: number;
  globalTime: any;
  skewAmount: any;
  isMobile: boolean;
  isTablet: boolean;
  radius: number;
  ySpacing: number;
  lang: 'en' | 'ka';
  onSelect: (asset: MediaAsset) => void;
}) => {
  const totalHeight = totalCards * ySpacing;
  const spiralHeight = isMobile ? 800 : 1000;

  const rawY = useTransform(globalTime, (t: number) => index * ySpacing - t);
  const y = useTransform(rawY, (ry: number) => ((ry % totalHeight) + totalHeight) % totalHeight - totalHeight / 2);
  const angle = useTransform(y, (yVal: number) => (yVal / spiralHeight) * Math.PI * 2);
  const x = useTransform(angle, (a: number) => Math.sin(a) * radius);
  const z = useTransform(angle, (a: number) => Math.cos(a) * radius);
  const rY = useTransform(angle, (a: number) => (a * 180) / Math.PI + Math.sin(a) * -25);
  const rZ = useTransform(angle, (a: number) => Math.sin(a) * -15);
  const rX = useTransform(angle, (a: number) => Math.sin(a) * 10);

  const scale = useTransform(z, (zVal: number) => {
    const progress = (zVal + radius) / (radius * 2);
    return 0.7 + progress * 0.2;
  });

  const opacity = useTransform(y, (yVal: number) => {
    const a = (yVal / spiralHeight) * Math.PI * 2;
    const zVal = Math.cos(a) * radius;
    const progress = (zVal + radius) / (radius * 2);
    const depthFade = 0.4 + progress * 0.6;
    let heightFade = 1 - Math.pow(Math.abs(yVal / (totalHeight / 2)), 16);
    if (heightFade < 0) heightFade = 0;
    return depthFade * heightFade;
  });

  const zIndex = useTransform(z, (zVal) => Math.round(zVal));

  const isVideo = card.type === 'video';

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(card)}
      aria-label={card.title[lang]}
      style={{
        position: 'absolute',
        x,
        y,
        z,
        rotateY: rY,
        rotateZ: rZ,
        rotateX: rX,
        scale,
        opacity,
        zIndex,
        skewY: skewAmount,
        width: isMobile ? '62vw' : isTablet ? '34vw' : '18vw',
        height: isMobile ? '42vw' : isTablet ? '23vw' : '12.5vw',
        borderRadius: isMobile ? 12 : 20,
        overflow: 'hidden',
        boxShadow: '0 20px 50px rgba(0,0,0,0.55)',
        transformOrigin: 'center center',
        border: '1px solid rgba(255,255,255,0.12)',
        padding: 0,
        background: '#111',
        cursor: 'pointer',
      }}
    >
      {isVideo ? (
        <SmartVideo
          src={card.src}
          poster={card.poster}
          objectPosition={card.objectPosition}
          ariaLabel={card.title[lang]}
          style={{ pointerEvents: 'none' }}
        />
      ) : (
        <img
          src={card.src}
          alt={card.title[lang]}
          loading="lazy"
          decoding="async"
          draggable={false}
          onError={(e) => {
            if (e.currentTarget.src.endsWith('/gallery/D6.webp')) return;
            e.currentTarget.src = '/gallery/D6.webp';
          }}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: card.objectPosition,
            display: 'block',
            pointerEvents: 'none',
          }}
        />
      )}
    </motion.button>
  );
};

export default function ThreeDScrollGallery({ onOpenBooking, onSelectMedia }: HeaderProps) {
  const { lang, setLang, t } = useLanguage();
  const [dimensions, setDimensions] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1600,
    height: typeof window !== 'undefined' ? window.innerHeight : 900,
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () =>
      setDimensions({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = dimensions.width <= 768;
  const isTablet = dimensions.width > 768 && dimensions.width <= 1024;
  const radius = isMobile ? 180 : isTablet ? 350 : 550;
  const ySpacing = isMobile ? 140 : isTablet ? 120 : 95;

  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress, scrollY } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const scrollVelocity = useVelocity(scrollYProgress);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const skewAmount = useTransform(smoothVelocity, [-0.5, 0, 0.5], [15, 0, -15]);

  const globalTime = useMotionValue(0);
  const lastScroll = useRef(0);
  const dragVelocityRef = useRef(0);
  const isDraggingRef = useRef(false);
  const lastPointerYRef = useRef(0);
  const lastPointerXRef = useRef(0);

  useAnimationFrame((_, delta) => {
    const currentScroll = scrollYProgress.get();
    const scrollDelta = currentScroll - lastScroll.current;
    lastScroll.current = currentScroll;

    if (currentScroll >= 1 && !isDraggingRef.current && Math.abs(dragVelocityRef.current) <= 0.05) {
      return;
    }

    let step = isDraggingRef.current ? 0 : delta * 0.025;
    step += scrollDelta * 2000;
    if (!isDraggingRef.current && Math.abs(dragVelocityRef.current) > 0.05) {
      step += dragVelocityRef.current;
      dragVelocityRef.current *= 0.94;
    }

    globalTime.set(globalTime.get() + step);
  });

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button, a, nav')) return;
    isDraggingRef.current = true;
    lastPointerYRef.current = e.clientY;
    lastPointerXRef.current = e.clientX;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dy = lastPointerYRef.current - e.clientY;
    const dx = lastPointerXRef.current - e.clientX;
    lastPointerYRef.current = e.clientY;
    lastPointerXRef.current = e.clientX;
    const impulse = (dy + dx * 0.65) * 1.4;
    globalTime.set(globalTime.get() + impulse);
    dragVelocityRef.current = impulse * 0.6;
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  // Nav hide/reveal on scroll
  const [navHidden, setNavHidden] = useState(false);
  const scrollTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useMotionValueEvent(scrollY, 'change', () => {
    if (mobileMenuOpen) return;
    setNavHidden((prev) => (prev ? prev : true));
    if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    scrollTimeout.current = setTimeout(() => {
      setNavHidden(false);
    }, 240);
  });

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const navItems: { key: string; label: string; action: () => void; isContact?: boolean }[] = [
    { key: 'home', label: t.nav.home, action: () => scrollToSection('home') },
    { key: 'portfolio', label: t.nav.portfolio, action: () => scrollToSection('testimonials') },
    { key: 'about', label: t.nav.about, action: () => scrollToSection('about') },
    { key: 'services', label: t.nav.services, action: () => scrollToSection('services') },
    {
      key: 'contact',
      label: t.nav.contact,
      action: () => {
        setMobileMenuOpen(false);
        onOpenBooking();
      },
      isContact: true,
    },
  ];

  const isKa = lang === 'ka';
  const itemHeight = 24;

  const NavItem = ({
    label,
    isContact,
    onClick,
  }: {
    label: string;
    isContact?: boolean;
    onClick: () => void;
  }) => (
    <motion.button
      type="button"
      onClick={onClick}
      initial="rest"
      whileHover="hover"
      animate="rest"
      variants={{
        rest: {
          backgroundColor: isContact ? '#FEFEFF' : 'rgba(255, 255, 255, 0.09)',
          color: isContact ? '#010001' : '#FEFEFF',
        },
        hover: {
          backgroundColor: isContact ? '#ff3232' : '#FEFEFF',
          color: isContact ? '#FEFEFF' : '#010001',
        },
      }}
      transition={{ duration: 0.28 }}
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: isKa ? '5px 11px' : '5px 13px',
        borderRadius: '8px',
        cursor: 'pointer',
        border: 'none',
        whiteSpace: 'nowrap',
        fontFamily: 'var(--font-active)',
      }}
    >
      <div style={{ height: `${itemHeight}px`, overflow: 'hidden', position: 'relative' }}>
        <motion.div
          variants={{ rest: { y: 0 }, hover: { y: -itemHeight } }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          style={{ display: 'flex', flexDirection: 'column' }}
        >
          <span
            style={{
              fontSize: isKa ? '13px' : '14px',
              fontWeight: 500,
              lineHeight: `${itemHeight}px`,
              height: `${itemHeight}px`,
            }}
          >
            {label}
          </span>
          <span
            style={{
              fontSize: isKa ? '13px' : '14px',
              fontWeight: 500,
              lineHeight: `${itemHeight}px`,
              height: `${itemHeight}px`,
            }}
          >
            {label}
          </span>
        </motion.div>
      </div>
    </motion.button>
  );

  const LangSwitch = () => (
    <div
      role="group"
      aria-label={t.langToggleLabel}
      className="inline-flex shrink-0 items-center rounded-lg border border-white/15 bg-black/50 p-0.5"
      style={{ fontFamily: "'Parkinsans', sans-serif" }}
    >
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`rounded-md px-2 py-1 text-[11px] font-semibold tracking-wider transition cursor-pointer ${
          lang === 'en' ? 'bg-white text-black' : 'text-white/70 hover:text-white'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang('ka')}
        aria-pressed={lang === 'ka'}
        className={`rounded-md px-2 py-1 text-[11px] font-semibold tracking-wider transition cursor-pointer ${
          lang === 'ka' ? 'bg-[#ff3232] text-white' : 'text-white/70 hover:text-white'
        }`}
      >
        KA
      </button>
    </div>
  );

  return (
    <section
      id="home"
      ref={containerRef}
      className="font-studio"
      style={{
        width: '100%',
        height: '350vh',
        backgroundColor: '#010001',
        position: 'relative',
      }}
    >
      {/* Persistent Fixed Navigation Bar */}
      <motion.header
        animate={{ y: navHidden ? -100 : 0, opacity: navHidden ? 0 : 1, x: '-50%' }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        style={{
          position: 'fixed',
          top: '22px',
          left: '50%',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          padding: '7px 12px',
          gap: isMobile ? '10px' : '14px',
          background: 'rgba(6, 6, 8, 0.72)',
          backdropFilter: 'blur(12px)',
          borderRadius: '12px',
          zIndex: 140,
          border: '1px solid rgba(255, 255, 255, 0.14)',
          width: isMobile ? 'calc(100% - 28px)' : 'auto',
          maxWidth: 'calc(100vw - 24px)',
          justifyContent: isMobile ? 'space-between' : 'center',
        }}
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('home');
          }}
          className="shrink-0 no-underline"
        >
          <BrandMark size={isMobile ? 'sm' : 'md'} />
        </a>

        {isMobile ? (
          <div className="flex items-center gap-2">
            <LangSwitch />
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={mobileMenuOpen}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white cursor-pointer"
            >
              {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        ) : (
          <nav aria-label="Primary" className="flex items-center gap-1.5">
            {navItems.map((item) => (
              <NavItem
                key={item.key}
                label={item.label}
                isContact={item.isContact}
                onClick={item.action}
              />
            ))}
            <div className="ml-1 pl-2 border-l border-white/15">
              <LangSwitch />
            </div>
          </nav>
        )}
      </motion.header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobile && mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="font-studio fixed left-3.5 right-3.5 top-[78px] z-[139] rounded-2xl border border-white/15 bg-[#08080a]/95 p-4 shadow-2xl backdrop-blur-xl"
          >
            <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={item.action}
                  className={`w-full rounded-xl px-4 py-3 text-left text-sm font-medium transition cursor-pointer ${
                    item.isContact
                      ? 'bg-[#FEFEFF] text-[#010001] text-center mt-1'
                      : 'bg-white/5 text-white hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky 3D Helix Canvas */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerUp}
        style={{
          position: 'sticky',
          top: 0,
          width: '100%',
          height: '100vh',
          overflow: 'hidden',
          touchAction: 'pan-y',
          cursor: 'grab',
        }}
      >
        {/* Decorative Vertical Ruler Patterns */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: 0,
            width: isMobile ? 36 : 80,
            height: 2,
            background: '#ff3232',
            zIndex: 6,
            transform: 'translateY(-50%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: '-10vh',
            bottom: '-10vh',
            left: 0,
            width: isMobile ? 36 : 80,
            zIndex: 5,
            overflow: 'hidden',
            opacity: 0.16,
            pointerEvents: 'none',
          }}
        >
          <motion.div
            style={{
              display: 'flex',
              flexDirection: 'column',
              width: '100%',
              y: useTransform(globalTime, (t) => (t * 4) % 200),
            }}
          >
            {Array.from({ length: 150 }).map((_, i) => (
              <div
                key={`left-${i}`}
                style={{ height: 20, display: 'flex', alignItems: 'center', justifyContent: 'flex-start' }}
              >
                <div
                  style={{
                    height: 2,
                    width: i % 10 === 0 ? 80 : i % 5 === 0 ? 50 : 25,
                    background: '#fff',
                  }}
                />
              </div>
            ))}
          </motion.div>
        </div>

        <div
          style={{
            position: 'absolute',
            top: '50%',
            right: 0,
            width: isMobile ? 36 : 80,
            height: 2,
            background: '#ff3232',
            zIndex: 6,
            transform: 'translateY(-50%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: '-10vh',
            bottom: '-10vh',
            right: 0,
            width: isMobile ? 36 : 80,
            zIndex: 5,
            overflow: 'hidden',
            opacity: 0.16,
            pointerEvents: 'none',
          }}
        >
          <motion.div
            style={{
              display: 'flex',
              flexDirection: 'column',
              width: '100%',
              y: useTransform(globalTime, (t) => (t * 4) % 200),
            }}
          >
            {Array.from({ length: 150 }).map((_, i) => (
              <div
                key={`right-${i}`}
                style={{ height: 20, display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}
              >
                <div
                  style={{
                    height: 2,
                    width: i % 10 === 0 ? 80 : i % 5 === 0 ? 50 : 25,
                    background: '#fff',
                  }}
                />
              </div>
            ))}
          </motion.div>
        </div>

        {/* 3D Vertical Helix Gallery */}
        <div style={{ position: 'absolute', inset: 0, perspective: '2000px', zIndex: 10 }}>
          <motion.div
            style={{
              position: 'absolute',
              inset: 0,
              transformStyle: 'preserve-3d',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            {HELIX_CARDS.map((card, i) => (
              <HelixCard
                key={`${card.id}-${i}`}
                card={card}
                index={i}
                globalTime={globalTime}
                skewAmount={skewAmount}
                isMobile={isMobile}
                isTablet={isTablet}
                radius={radius}
                ySpacing={ySpacing}
                lang={lang}
                onSelect={onSelectMedia}
              />
            ))}
          </motion.div>
        </div>

        {/* Verbatim English Hero Interaction Prompts */}
        <div
          className="pointer-events-none fixed bottom-6 left-0 right-0 z-20 flex items-center justify-between px-6 sm:px-10"
          style={{
            position: 'absolute',
            fontFamily: "'Parkinsans', sans-serif",
            color: 'rgba(255,255,255,0.75)',
            fontSize: '12px',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
          }}
        >
          <span>{t.heroHints.dragToSpin}</span>
          <span>{t.heroHints.scrollToEnter}</span>
        </div>
      </div>
    </section>
  );
}
