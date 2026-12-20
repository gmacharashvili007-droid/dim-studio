import React, { useState } from 'react';
import PhotographerStudioHeader from './components/templates/video-photography-agency-landing-page/Photographer Studio Header';
import AboutUs from './components/templates/video-photography-agency-landing-page/About Us';
import MarkusWeddingAisleBg from './components/ui/markus-wedding-aisle-bg';
import Services from './components/templates/video-photography-agency-landing-page/Services';
import TestimonialsImgenai from './components/TestimonialsImgenai';
import OurGellery from './components/templates/video-photography-agency-landing-page/Our Gellery';
import { BookingModal } from './components/BookingModal';
import { PortfolioLightbox } from './components/PortfolioLightbox';
import { JotformAgentEmbed } from './components/JotformAgentEmbed';
import { ALL_MEDIA, type MediaAsset } from './data/media';
import { LanguageProvider } from './i18n/LanguageContext';
import { wrapIndex } from './utils/booking';

function StudioApp() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [initialServiceId, setInitialServiceId] = useState<string | undefined>(undefined);
  const [lightboxItems, setLightboxItems] = useState<MediaAsset[]>(ALL_MEDIA);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openBooking = (serviceId?: string) => {
    setInitialServiceId(serviceId);
    setBookingOpen(true);
  };

  const openLightbox = (asset: MediaAsset, list: MediaAsset[] = ALL_MEDIA) => {
    const idx = list.findIndex((item) => item.id === asset.id);
    setLightboxItems(list);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  const navigateLightbox = (delta: number) => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return wrapIndex(prev, delta, lightboxItems.length);
    });
  };

  return (
    <main className="min-h-screen bg-[#010001] text-[#FEFEFF]">
      <PhotographerStudioHeader
        onOpenBooking={() => openBooking()}
        onSelectMedia={(asset) => openLightbox(asset, ALL_MEDIA)}
      />
      <AboutUs />
      <section
        id="background-slot"
        aria-label="Background section"
        className="relative min-h-screen w-full overflow-hidden bg-[#010001]"
      >
        <MarkusWeddingAisleBg />
        <div className="relative z-10 min-h-screen w-full" data-slot="[BACKGROUND_PROMPT_SLOT]" />
      </section>
      <Services onOpenBooking={openBooking} />
      <TestimonialsImgenai className="scroll-mt-24" />
      <OurGellery onOpenBooking={() => openBooking()} />

      <BookingModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        initialServiceId={initialServiceId}
      />
      <PortfolioLightbox
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={navigateLightbox}
      />
      <JotformAgentEmbed />
    </main>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <StudioApp />
    </LanguageProvider>
  );
}
