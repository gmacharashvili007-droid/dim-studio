import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { MediaAsset } from '../data/media';
import { useLanguage } from '../i18n/LanguageContext';

interface PortfolioLightboxProps {
  items: MediaAsset[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (delta: number) => void;
}

export function PortfolioLightbox({ items, activeIndex, onClose, onNavigate }: PortfolioLightboxProps) {
  const { lang, t } = useLanguage();
  const active = activeIndex !== null ? items[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onNavigate(-1);
      if (e.key === 'ArrowRight') onNavigate(1);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {active && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={active.title[lang]}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[210] flex flex-col items-center justify-center bg-black/95 p-4 sm:p-8"
          style={{ backdropFilter: 'blur(8px)' }}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label={t.portfolio.closeLightbox}
            className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white hover:text-black cursor-pointer"
          >
            <X size={20} />
          </button>

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate(-1);
                }}
                aria-label={t.portfolio.prevItem}
                className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white transition hover:bg-white hover:text-black cursor-pointer sm:left-6"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate(1);
                }}
                aria-label={t.portfolio.nextItem}
                className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white transition hover:bg-white hover:text-black cursor-pointer sm:right-6"
              >
                <ChevronRight size={22} />
              </button>
            </>
          )}

          <motion.div
            key={active.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[82vh] w-full max-w-5xl flex-col items-center gap-4"
          >
            <div className="relative flex max-h-[72vh] w-full items-center justify-center overflow-hidden rounded-xl bg-black">
              {active.type === 'video' ? (
                <video
                  src={active.src}
                  poster={active.poster || '/gallery/D6.webp'}
                  controls
                  autoPlay
                  playsInline
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    const fallback = e.currentTarget.nextElementSibling as HTMLImageElement | null;
                    if (fallback) fallback.style.display = 'block';
                  }}
                  className="max-h-[72vh] w-full rounded-xl object-contain"
                />
              ) : (
                <img
                  src={active.src}
                  alt={active.title[lang]}
                  decoding="async"
                  onError={(e) => {
                    if (e.currentTarget.src.endsWith('/gallery/D6.webp')) return;
                    e.currentTarget.src = '/gallery/D6.webp';
                  }}
                  className="max-h-[72vh] w-auto rounded-xl object-contain"
                />
              )}
              {active.type === 'video' && (
                <img
                  src={active.poster || '/gallery/D6.webp'}
                  alt={active.title[lang]}
                  onError={(e) => {
                    if (e.currentTarget.src.endsWith('/gallery/D6.webp')) return;
                    e.currentTarget.src = '/gallery/D6.webp';
                  }}
                  style={{ display: 'none' }}
                  className="max-h-[72vh] w-auto rounded-xl object-contain"
                />
              )}
            </div>
            <div className="font-studio text-center">
              <div className="text-base font-medium text-white">{active.title[lang]}</div>
              <div className="mt-1 text-xs text-white/65">
                {active.caption[lang]} · {activeIndex + 1} / {items.length}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
