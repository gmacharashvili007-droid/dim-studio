import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { useLanguage } from '../../../i18n/LanguageContext';
import { STUDIO_CONTACT } from '../../../i18n/translations';

export default function Footer({
  style,
  onOpenBooking,
}: {
  style?: React.CSSProperties;
  onOpenBooking?: () => void;
}) {
  const { t, lang } = useLanguage();
  const [copied, setCopied] = useState(false);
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
    <footer
      className="font-studio"
      style={{
        ...style,
        backgroundColor: 'rgba(4,4,6,0.82)',
        backdropFilter: 'blur(4px)',
        color: '#FEFEFF',
        padding: 'clamp(48px, 7vw, 84px) clamp(20px, 4vw, 48px) 84px clamp(20px, 4vw, 48px)',
        position: 'relative',
        zIndex: 10,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      {/* Huge Heading calibrated for zero clipping in both EN and KA */}
      <h2
        className="dim-text-safe"
        style={{
          fontSize: isKa ? 'clamp(34px, 7.6vw, 118px)' : 'clamp(40px, 10.2vw, 152px)',
          fontWeight: 500,
          lineHeight: isKa ? 1.2 : 1.04,
          letterSpacing: isKa ? '-0.02em' : '-0.04em',
          margin: '0 0 clamp(36px, 6vw, 72px) 0',
          textAlign: 'center',
        }}
      >
        {t.footer.heading}
      </h2>

      {/* Responsive 4-Column Editorial Grid */}
      <div
        className="grid grid-cols-1 gap-8 text-sm sm:grid-cols-2 lg:grid-cols-4"
        style={{
          marginBottom: '48px',
          lineHeight: isKa ? 1.65 : 1.6,
          color: '#CDCCCD',
        }}
      >
        {/* Column 1 */}
        <div className="space-y-5">
          <div>
            {t.footer.col1Poetic.map((line) => (
              <div key={line}>{line}</div>
            ))}
          </div>
          <div>
            <div style={{ color: '#FEFEFF', fontWeight: 500 }}>{t.footer.phoneLabel}</div>
            <a href={STUDIO_CONTACT.phoneHref} className="text-white/90 no-underline hover:text-[#ff3232]">
              {STUDIO_CONTACT.phoneDisplay}
            </a>
          </div>
          <div>
            <div style={{ color: '#FEFEFF', fontWeight: 500 }}>{t.footer.emailLabel}</div>
            <div>{STUDIO_CONTACT.email}</div>
          </div>
        </div>

        {/* Column 2 */}
        <div className="space-y-5 sm:text-right lg:text-right">
          <div>
            {t.footer.col2Poetic.map((line) => (
              <div key={line}>{line}</div>
            ))}
          </div>
          <div>
            <div style={{ color: '#FEFEFF', fontWeight: 500 }}>{t.footer.bookingLabel}</div>
            <div>{t.footer.bookingValue}</div>
          </div>
          <div>
            <div style={{ color: '#FEFEFF', fontWeight: 500 }}>{t.footer.deliveryLabel}</div>
            <div>{t.footer.deliveryValue}</div>
          </div>
        </div>

        {/* Column 3 */}
        <div className="space-y-5">
          <div>
            {t.footer.col3Poetic.map((line) => (
              <div key={line}>{line}</div>
            ))}
          </div>
          <div>
            <div style={{ color: '#FEFEFF', fontWeight: 500 }}>{t.footer.depositLabel}</div>
            <div>{t.footer.depositValue}</div>
          </div>
        </div>

        {/* Column 4 */}
        <div className="space-y-5 sm:text-right lg:text-right">
          <div>
            {t.footer.col4Poetic.map((line) => (
              <div key={line}>{line}</div>
            ))}
          </div>
          <div>
            <div style={{ color: '#FEFEFF', fontWeight: 500 }}>{t.footer.ibanLabel}</div>
            <button
              type="button"
              onClick={handleCopyIban}
              className="mt-1 inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-white/10 px-2.5 py-1 font-mono text-xs text-white transition hover:bg-white hover:text-black cursor-pointer"
            >
              <span>{STUDIO_CONTACT.iban}</span>
              {copied ? <Check size={12} /> : <Copy size={12} />}
            </button>
          </div>
          {onOpenBooking && (
            <div className="pt-1">
              <button
                type="button"
                onClick={onOpenBooking}
                className="rounded-xl bg-[#FEFEFF] px-5 py-2.5 text-sm font-medium text-[#010001] transition hover:bg-[#ff3232] hover:text-white cursor-pointer"
              >
                {t.footer.bookButton}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="mb-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-5 text-xs text-white/70">
        <span>{t.footer.copyright}</span>
        <div className="flex items-center gap-4 text-white/85">
          <span>IG</span>
          <span>TK</span>
          <span>FB</span>
        </div>
      </div>

      {/* Decorative Ruler Pattern at Bottom */}
      <div
        style={{
          position: 'absolute',
          bottom: 24,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '90%',
          maxWidth: '1200px',
          height: 36,
          overflow: 'hidden',
          opacity: 0.6,
          maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', width: '100%', height: '100%' }}>
          {Array.from({ length: 121 }).map((_, i) => (
            <div
              key={i}
              style={{
                width: 2,
                height: i % 10 === 0 ? 32 : i % 5 === 0 ? 22 : 10,
                background: i === 60 ? '#ff3232' : '#fff',
              }}
            />
          ))}
        </div>
      </div>
    </footer>
  );
}
