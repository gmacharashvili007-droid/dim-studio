import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ABOUT_COLUMN_IMAGE, SERVICES_VIDEO } from '../../../data/media';
import { useLanguage } from '../../../i18n/LanguageContext';
import { SmartVideo } from '../../SmartVideo';

interface AboutServicesProps {
  onOpenBooking: (serviceId?: string) => void;
}

export default function AboutServices({ onOpenBooking }: AboutServicesProps) {
  const { t, lang } = useLanguage();
  const [isHovered, setIsHovered] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.25 });
  const isKa = lang === 'ka';

  return (
    <section
      id="about"
      ref={sectionRef}
      className="font-studio"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        backgroundColor: '#000001',
        display: 'flex',
        flexDirection: 'row',
        flexWrap: 'wrap',
        color: '#FFFEFF',
        overflow: 'hidden',
      }}
    >
      {/* Left Column: About DIM Studio */}
      <div
        style={{
          flex: '1 1 50%',
          minWidth: '320px',
          position: 'relative',
          minHeight: '760px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 'clamp(92px, 8.5vw, 118px) clamp(36px, 5.5vw, 76px) clamp(36px, 5vw, 68px)',
          boxSizing: 'border-box',
          overflow: 'hidden',
        }}
      >
        {/* Left Shutter Reveal */}
        <motion.div
          initial={{ y: 0 }}
          animate={isInView ? { y: '-100%' } : { y: 0 }}
          transition={{ duration: 1.05, ease: [0.77, 0, 0.175, 1] }}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: '#000',
            zIndex: 50,
            pointerEvents: 'none',
          }}
        />

        {/* Real gallery portrait background with focal point protection */}
        <img
          src={ABOUT_COLUMN_IMAGE.src}
          alt={ABOUT_COLUMN_IMAGE.title[lang]}
          loading="lazy"
          decoding="async"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: ABOUT_COLUMN_IMAGE.objectPosition,
            zIndex: 1,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 2,
            background:
              'linear-gradient(180deg, rgba(0,0,0,0.68) 0%, rgba(0,0,0,0.34) 48%, rgba(0,0,0,0.72) 100%)',
          }}
        />

        <div style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '580px' }}>
          <motion.h2
            key={`about-h-${lang}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.45, ease: 'easeOut' }}
            className="dim-text-safe"
            style={{
              fontWeight: 500,
              fontSize: isKa ? 'clamp(36px, 4.8vw, 58px)' : 'clamp(44px, 5.5vw, 68px)',
              lineHeight: isKa ? 1.24 : 1.12,
              letterSpacing: isKa ? '-0.015em' : '-2.5px',
              margin: 0,
            }}
          >
            {t.aboutServices.aboutTitleLine1}{' '}
            <br />
            {t.aboutServices.aboutTitleLine2}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.6, ease: 'easeOut' }}
            style={{
              fontWeight: 400,
              fontSize: isKa ? '15.5px' : '17.5px',
              lineHeight: isKa ? 1.62 : 1.58,
              margin: 0,
              color: 'rgba(255,255,255,0.9)',
            }}
          >
            {t.aboutServices.aboutBody}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.75, ease: 'easeOut' }}
          style={{ position: 'relative', zIndex: 10, alignSelf: 'flex-end', marginTop: '36px' }}
        >
          <button
            type="button"
            onClick={() => onOpenBooking()}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{
              position: 'relative',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              padding: '10px 24px',
              background: isHovered ? '#FE3332' : '#FFFEFF',
              borderRadius: '10px',
              border: 'none',
              cursor: 'pointer',
              fontWeight: 500,
              fontSize: isKa ? '15px' : '16px',
              lineHeight: '28px',
              transition: 'background-color 0.28s ease',
              overflow: 'hidden',
              minWidth: '150px',
              height: '48px',
              fontFamily: 'var(--font-active)',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                transition: 'transform 0.3s cubic-bezier(0.76, 0, 0.24, 1)',
                transform: isHovered ? 'translateY(-100%)' : 'translateY(0)',
                position: 'relative',
                width: '100%',
                textAlign: 'center',
              }}
            >
              <span style={{ color: '#1C1819', whiteSpace: 'nowrap' }}>{t.aboutServices.aboutCta}</span>
              <span style={{ position: 'absolute', top: '100%', left: 0, right: 0, color: '#FFFEFF', whiteSpace: 'nowrap' }}>
                {t.aboutServices.aboutCta}
              </span>
            </div>
          </button>
        </motion.div>
      </div>

      {/* Right Column: Services + Real Looping 4K Wedding Film */}
      <div
        id="services"
        style={{
          flex: '1 1 50%',
          minWidth: '320px',
          position: 'relative',
          minHeight: '760px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 'clamp(92px, 8.5vw, 118px) clamp(36px, 5.5vw, 76px) clamp(36px, 5vw, 68px)',
          boxSizing: 'border-box',
          overflow: 'hidden',
        }}
      >
        {/* Right Shutter Reveal */}
        <motion.div
          initial={{ y: 0 }}
          animate={isInView ? { y: '100%' } : { y: 0 }}
          transition={{ duration: 1.05, ease: [0.77, 0, 0.175, 1] }}
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            width: '100%',
            height: '100%',
            backgroundColor: '#000',
            zIndex: 50,
            pointerEvents: 'none',
          }}
        />

        {/* Silent looping VIDEO1.mp4 paused offscreen via IntersectionObserver */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
          <SmartVideo
            src={SERVICES_VIDEO.src}
            poster={SERVICES_VIDEO.poster}
            ariaLabel={SERVICES_VIDEO.title[lang]}
          />
        </div>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 2,
            background:
              'linear-gradient(180deg, rgba(0,0,0,0.74) 0%, rgba(0,0,0,0.58) 55%, rgba(0,0,0,0.8) 100%)',
          }}
        />

        <div style={{ position: 'relative', zIndex: 10 }}>
          <p
            style={{
              margin: '0 0 20px 0',
              fontSize: '12px',
              letterSpacing: isKa ? '0.06em' : '0.16em',
              textTransform: isKa ? 'none' : 'uppercase',
              color: '#ff4a4a',
              fontWeight: 500,
            }}
          >
            {t.aboutServices.servicesLead}
          </p>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.06, delayChildren: 0.45 } },
            }}
            className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1"
          >
            {t.aboutServices.services.map((service) => (
              <motion.button
                key={service.id}
                type="button"
                onClick={() => onOpenBooking(service.id)}
                variants={{
                  hidden: { opacity: 0, x: -16 },
                  visible: { opacity: 1, x: 0, transition: { duration: 0.45, ease: 'easeOut' } },
                }}
                className="group flex items-center gap-3.5 rounded-xl px-2 py-1.5 text-left transition hover:bg-white/10 cursor-pointer"
                style={{ border: 'none', background: 'transparent', color: '#FEFEFF' }}
              >
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 shrink-0 rounded-full bg-white transition group-hover:bg-[#ff3232]"
                />
                <span className="min-w-0">
                  <span
                    className="block font-medium"
                    style={{
                      fontSize: isKa ? 'clamp(16px, 1.9vw, 22px)' : 'clamp(18px, 2.2vw, 25px)',
                      lineHeight: isKa ? 1.35 : 1.25,
                    }}
                  >
                    {service.label}
                  </span>
                  <span
                    className="block text-xs text-white/65"
                    style={{ lineHeight: isKa ? 1.5 : 1.35 }}
                  >
                    {service.detail}
                  </span>
                </span>
              </motion.button>
            ))}
          </motion.div>
        </div>

        <div
          style={{
            position: 'relative',
            zIndex: 10,
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px',
            marginTop: '36px',
          }}
        >
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="rounded-xl border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-[#ff3232] hover:border-[#ff3232] cursor-pointer"
          >
            {t.aboutServices.bookCta}
          </button>

          <motion.h2
            key={`services-h-${lang}`}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.45, ease: 'easeOut' }}
            className="dim-text-safe"
            style={{
              fontWeight: 500,
              fontSize: isKa ? 'clamp(36px, 4.8vw, 58px)' : 'clamp(44px, 5.5vw, 68px)',
              lineHeight: isKa ? 1.24 : 1.12,
              letterSpacing: isKa ? '-0.015em' : '-2.5px',
              margin: 0,
            }}
          >
            {t.aboutServices.servicesTitle}
          </motion.h2>
        </div>
      </div>
    </section>
  );
}
