import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Mail, Phone, Play } from 'lucide-react';
import { ALL_MEDIA, type MediaAsset, type MediaCategory } from '../data/media';
import { useLanguage } from '../i18n/LanguageContext';
import { STUDIO_CONTACT } from '../i18n/translations';
import { filterMediaByCategory } from '../utils/booking';
import { SmartVideo } from './SmartVideo';

interface PortfolioShowcaseProps {
  onSelectMedia: (asset: MediaAsset, filteredList: MediaAsset[]) => void;
  onOpenBooking: () => void;
}

const CATEGORIES: MediaCategory[] = ['all', 'ceremony', 'portraits', 'cinema', 'details'];

export function PortfolioShowcase({ onSelectMedia, onOpenBooking }: PortfolioShowcaseProps) {
  const { t, lang } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<MediaCategory>('all');
  const [copied, setCopied] = useState(false);

  const filtered = useMemo(() => filterMediaByCategory(ALL_MEDIA, activeCategory), [activeCategory]);
  const isKa = lang === 'ka';

  const handleCopyIban = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_CONTACT.iban);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="portfolio"
      className="font-studio relative w-full bg-[#040406] px-5 py-20 text-[#FEFEFF] sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading + Category Filter Controls */}
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.18em] text-[#ff3232]">
              {t.portfolio.eyebrow}
            </p>
            <h2
              className="dim-text-safe m-0 font-medium"
              style={{
                fontSize: isKa ? 'clamp(30px, 4vw, 48px)' : 'clamp(34px, 4.8vw, 56px)',
                lineHeight: isKa ? 1.24 : 1.12,
              }}
            >
              {t.portfolio.title}
            </h2>
            <p
              className="mt-3 text-sm text-white/70 sm:text-base"
              style={{ lineHeight: isKa ? 1.6 : 1.5 }}
            >
              {t.portfolio.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t.portfolio.title}
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((cat) => {
              const active = cat === activeCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-xl border px-4 py-2 text-xs font-medium transition cursor-pointer sm:text-sm ${
                    active
                      ? 'border-[#ff3232] bg-[#ff3232] text-white'
                      : 'border-white/15 bg-white/[0.04] text-white/75 hover:border-white/35 hover:text-white'
                  }`}
                  style={{ lineHeight: 1.35 }}
                >
                  {t.portfolio.filters[cat]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Media Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-12 text-center text-sm text-white/60">
            {t.portfolio.emptyState}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25) }}
                onClick={() => onSelectMedia(item, filtered)}
                aria-label={`${t.portfolio.openLightbox}: ${item.title[lang]}`}
                className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#101013] p-0 text-left cursor-pointer"
              >
                {item.type === 'video' ? (
                  <SmartVideo
                    src={item.src}
                    poster={item.poster}
                    ariaLabel={item.title[lang]}
                  />
                ) : (
                  <img
                    src={item.src}
                    alt={item.title[lang]}
                    loading="lazy"
                    decoding="async"
                    onError={(e) => {
                      if (e.currentTarget.src.endsWith('/gallery/D6.webp')) return;
                      e.currentTarget.src = '/gallery/D6.webp';
                    }}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    style={{ objectPosition: item.objectPosition }}
                  />
                )}

                <div
                  className="pointer-events-none absolute inset-0 flex flex-col justify-between p-4"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.78) 100%)',
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 rounded-md border border-white/20 bg-black/60 px-2 py-1 text-[10px] font-medium uppercase tracking-wider text-white backdrop-blur-sm">
                      {item.type === 'video' && <Play size={10} fill="currentColor" />}
                      {item.type === 'video' ? t.portfolio.videoBadge : t.portfolio.photoBadge}
                    </span>
                  </div>
                  <div>
                    <div
                      className="text-sm font-medium text-white sm:text-base"
                      style={{ lineHeight: isKa ? 1.38 : 1.25 }}
                    >
                      {item.title[lang]}
                    </div>
                    <div
                      className="mt-0.5 text-xs text-white/70"
                      style={{ lineHeight: isKa ? 1.5 : 1.35 }}
                    >
                      {item.caption[lang]}
                    </div>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        )}

        {/* Booking & Delivery Terms Panel */}
        <div
          id="contact"
          className="mt-16 rounded-2xl border border-white/12 bg-white/[0.03] p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="mb-1.5 text-xs font-medium uppercase tracking-[0.18em] text-[#ff3232]">
                {t.terms.eyebrow}
              </p>
              <h3
                className="dim-text-safe m-0 font-medium"
                style={{
                  fontSize: isKa ? 'clamp(22px, 3vw, 32px)' : 'clamp(24px, 3.4vw, 36px)',
                  lineHeight: isKa ? 1.25 : 1.15,
                }}
              >
                {t.terms.title}
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={STUDIO_CONTACT.phoneHref}
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white hover:text-black"
              >
                <Phone size={15} className="text-[#ff3232]" />
                {STUDIO_CONTACT.phoneDisplay}
              </a>
              <button
                type="button"
                onClick={onOpenBooking}
                className="rounded-xl bg-[#FEFEFF] px-5 py-2.5 text-sm font-medium text-[#010001] transition hover:bg-[#ff3232] hover:text-white cursor-pointer"
              >
                {t.footer.bookButton}
              </button>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-white/10 bg-black/40 p-4">
              <div className="text-xs text-white/55">{t.terms.bookingLabel}</div>
              <div className="mt-1.5 text-sm font-medium text-white" style={{ lineHeight: isKa ? 1.45 : 1.35 }}>
                {t.terms.bookingValue}
              </div>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/40 p-4">
              <div className="text-xs text-white/55">{t.terms.depositLabel}</div>
              <div className="mt-1.5 text-sm font-medium text-white" style={{ lineHeight: isKa ? 1.45 : 1.35 }}>
                {t.terms.depositValue}
              </div>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/40 p-4">
              <div className="text-xs text-white/55">{t.terms.deliveryLabel}</div>
              <div className="mt-1.5 text-sm font-medium text-white" style={{ lineHeight: isKa ? 1.45 : 1.35 }}>
                {t.terms.deliveryValue}
              </div>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/40 p-4">
              <div className="text-xs text-white/55">{t.terms.emailLabel}</div>
              <div className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium text-white">
                <Mail size={14} className="text-white/60" />
                {STUDIO_CONTACT.email}
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/50 px-4 py-3">
            <div className="min-w-0">
              <span className="text-xs text-white/55">{t.terms.ibanLabel}: </span>
              <span className="font-mono text-sm font-medium text-white break-all">{STUDIO_CONTACT.iban}</span>
            </div>
            <button
              type="button"
              onClick={handleCopyIban}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-white hover:text-black cursor-pointer"
            >
              {copied ? <Check size={13} /> : <Copy size={13} />}
              {copied ? t.terms.copiedIban : t.terms.copyIban}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
