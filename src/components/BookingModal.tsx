import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Phone, Mail, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { STUDIO_CONTACT } from '../i18n/translations';
import { formatBookingReference, validateBookingForm } from '../utils/booking';

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
  initialServiceId?: string;
}

export function BookingModal({ open, onClose, initialServiceId }: BookingModalProps) {
  const { t, lang } = useLanguage();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [weddingDate, setWeddingDate] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>(['sony-4k', 'photo-session']);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<{ name?: boolean; phone?: boolean; date?: boolean; services?: boolean }>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (open && initialServiceId) {
      setSelectedServices((prev) => (prev.includes(initialServiceId) ? prev : [...prev, initialServiceId]));
    }
  }, [open, initialServiceId]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const toggleService = (id: string) => {
    setSelectedServices((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
    setErrors((prev) => ({ ...prev, services: false }));
  };

  const handleCopyIban = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_CONTACT.iban);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateBookingForm({ name, phone, email, weddingDate, selectedServices, notes });
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setSubmittedRef(formatBookingReference(name, weddingDate));
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setName('');
    setPhone('');
    setEmail('');
    setWeddingDate('');
    setNotes('');
    setErrors({});
  };

  const isKa = lang === 'ka';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6"
          style={{ backgroundColor: 'rgba(1, 0, 1, 0.82)', backdropFilter: 'blur(10px)' }}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="font-studio relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#0a0a0c] text-[#FEFEFF] shadow-2xl"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-white/10 bg-[#0a0a0c]/95 px-6 py-5 backdrop-blur-md">
              <div>
                <p
                  className="mb-1 text-xs uppercase tracking-[0.18em] text-[#ff3232]"
                  style={{ lineHeight: isKa ? 1.45 : 1.3 }}
                >
                  {STUDIO_CONTACT.brandName}
                </p>
                <h2
                  id="booking-modal-title"
                  className="font-medium text-[#FEFEFF]"
                  style={{
                    fontSize: isKa ? 'clamp(20px, 2.8vw, 26px)' : 'clamp(22px, 3vw, 28px)',
                    lineHeight: isKa ? 1.28 : 1.18,
                  }}
                >
                  {t.bookingModal.title}
                </h2>
                <p
                  className="mt-1 text-sm text-white/65"
                  style={{ lineHeight: isKa ? 1.55 : 1.45 }}
                >
                  {t.bookingModal.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.bookingModal.close}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white/80 transition hover:bg-white/15 hover:text-white cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="px-6 py-6">
              {submittedRef ? (
                <div className="space-y-6 py-4 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#ff3232]/20 text-[#ff3232] border border-[#ff3232]/40">
                    <Check size={28} />
                  </div>
                  <div className="space-y-2">
                    <h3
                      className="text-2xl font-medium"
                      style={{ lineHeight: isKa ? 1.3 : 1.2 }}
                    >
                      {t.bookingModal.successTitle}
                    </h3>
                    <p
                      className="mx-auto max-w-md text-sm text-white/75"
                      style={{ lineHeight: isKa ? 1.6 : 1.5 }}
                    >
                      {t.bookingModal.successBody}
                    </p>
                    <div className="pt-2">
                      <span className="inline-block rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-sm tracking-wider text-white">
                        {t.bookingModal.successReference}: <strong>{submittedRef}</strong>
                      </span>
                    </div>
                  </div>

                  {/* IBAN & Direct Contact */}
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-left text-sm space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="text-xs text-white/55">{t.terms.ibanLabel}</div>
                        <div className="font-mono text-sm tracking-wide text-white mt-0.5">{STUDIO_CONTACT.iban}</div>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyIban}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-white hover:text-black cursor-pointer"
                      >
                        {copied ? <Check size={14} /> : <Copy size={14} />}
                        {copied ? t.terms.copiedIban : t.terms.copyIban}
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-4 border-t border-white/10 pt-3 text-xs text-white/75">
                      <a href={STUDIO_CONTACT.phoneHref} className="inline-flex items-center gap-1.5 hover:text-white">
                        <Phone size={13} /> {STUDIO_CONTACT.phoneDisplay}
                      </a>
                      <span className="inline-flex items-center gap-1.5">
                        <Mail size={13} /> {STUDIO_CONTACT.email}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={STUDIO_CONTACT.phoneHref}
                      className="rounded-xl bg-[#ff3232] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#e12828]"
                    >
                      {t.bookingModal.callNow}
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="rounded-xl border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/15 cursor-pointer"
                    >
                      {t.bookingModal.newRequest}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="booking-name" className="mb-1.5 block text-xs font-medium text-white/80">
                        {t.bookingModal.nameLabel} *
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          setErrors((prev) => ({ ...prev, name: false }));
                        }}
                        placeholder={t.bookingModal.namePlaceholder}
                        className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder-white/35 outline-none transition focus:border-[#ff3232]"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-[#ff5c5c]">{t.bookingModal.errors.name}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="booking-phone" className="mb-1.5 block text-xs font-medium text-white/80">
                        {t.bookingModal.phoneLabel} *
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          setErrors((prev) => ({ ...prev, phone: false }));
                        }}
                        placeholder={t.bookingModal.phonePlaceholder}
                        className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder-white/35 outline-none transition focus:border-[#ff3232]"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-[#ff5c5c]">{t.bookingModal.errors.phone}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="booking-email" className="mb-1.5 block text-xs font-medium text-white/80">
                        {t.bookingModal.emailLabel}
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t.bookingModal.emailPlaceholder}
                        className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder-white/35 outline-none transition focus:border-[#ff3232]"
                      />
                    </div>
                    <div>
                      <label htmlFor="booking-date" className="mb-1.5 block text-xs font-medium text-white/80">
                        {t.bookingModal.dateLabel} *
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        value={weddingDate}
                        onChange={(e) => {
                          setWeddingDate(e.target.value);
                          setErrors((prev) => ({ ...prev, date: false }));
                        }}
                        className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-[#ff3232] [color-scheme:dark]"
                      />
                      {errors.date && (
                        <p className="mt-1 text-xs text-[#ff5c5c]">{t.bookingModal.errors.date}</p>
                      )}
                    </div>
                  </div>

                  {/* Services Checklist */}
                  <div>
                    <div className="mb-2 text-xs font-medium text-white/80">
                      {t.bookingModal.servicesLabel} *
                    </div>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {t.aboutServices.services.map((service) => {
                        const active = selectedServices.includes(service.id);
                        return (
                          <button
                            key={service.id}
                            type="button"
                            onClick={() => toggleService(service.id)}
                            aria-pressed={active}
                            className={`flex items-center gap-2.5 rounded-xl border px-3 py-2 text-left text-xs transition cursor-pointer ${
                              active
                                ? 'border-[#ff3232] bg-[#ff3232]/15 text-white'
                                : 'border-white/12 bg-white/[0.03] text-white/75 hover:border-white/30'
                            }`}
                            style={{ lineHeight: isKa ? 1.45 : 1.35 }}
                          >
                            <span
                              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                                active ? 'border-[#ff3232] bg-[#ff3232]' : 'border-white/30'
                              }`}
                            >
                              {active && <Check size={11} className="text-white" />}
                            </span>
                            <span>{service.label}</span>
                          </button>
                        );
                      })}
                    </div>
                    {errors.services && (
                      <p className="mt-1 text-xs text-[#ff5c5c]">{t.bookingModal.errors.services}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="booking-notes" className="mb-1.5 block text-xs font-medium text-white/80">
                      {t.bookingModal.notesLabel}
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={t.bookingModal.notesPlaceholder}
                      className="w-full resize-none rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder-white/35 outline-none transition focus:border-[#ff3232]"
                    />
                  </div>

                  {/* Accurate Terms & IBAN Box */}
                  <div className="rounded-xl border border-white/12 bg-white/[0.03] p-4 space-y-2.5">
                    <p
                      className="text-xs text-white/75"
                      style={{ lineHeight: isKa ? 1.6 : 1.5 }}
                    >
                      {t.bookingModal.termsNotice}
                    </p>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2.5 text-xs">
                      <span className="font-mono text-white/95">{STUDIO_CONTACT.iban}</span>
                      <button
                        type="button"
                        onClick={handleCopyIban}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-2.5 py-1 text-xs text-white transition hover:bg-white hover:text-black cursor-pointer"
                      >
                        {copied ? <Check size={12} /> : <Copy size={12} />}
                        {copied ? t.terms.copiedIban : t.terms.copyIban}
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <a
                      href={STUDIO_CONTACT.phoneHref}
                      className="inline-flex items-center gap-2 text-xs text-white/75 transition hover:text-white"
                    >
                      <Phone size={14} className="text-[#ff3232]" />
                      {STUDIO_CONTACT.phoneDisplay}
                    </a>
                    <button
                      type="submit"
                      className="rounded-xl bg-[#FEFEFF] px-6 py-2.5 text-sm font-medium text-[#010001] transition hover:bg-[#ff3232] hover:text-white cursor-pointer"
                    >
                      {t.bookingModal.submit}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
