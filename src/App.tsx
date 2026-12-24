import { useCallback, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { VehicleSection } from './components/VehicleSection';
import { ServicesSection } from './components/ServicesSection';
import { BasukinathSection } from './components/BasukinathSection';
import { DestinationsSection } from './components/DestinationsSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { BookingSection } from './components/BookingSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import type { BookingPrefill } from './types';

export default function App() {
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill | null>(null);
  const [prefillSeq, setPrefillSeq] = useState(0);

  const navigateToBooking = useCallback((prefill: BookingPrefill) => {
    setBookingPrefill(prefill);
    setPrefillSeq((n) => n + 1);
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      const nameInput = document.getElementById('booking-name');
      if (nameInput instanceof HTMLInputElement) {
        nameInput.focus({ preventScroll: true });
      }
    }, 550);
  }, []);

  const handleSelectVehicle = useCallback(
    (vehicleId: string) => {
      navigateToBooking({ vehicleId });
    },
    [navigateToBooking]
  );

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-forest-900 focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <AboutSection />
        <VehicleSection onSelectVehicleForBooking={handleSelectVehicle} />
        <ServicesSection onSelectService={navigateToBooking} />
        <BasukinathSection onSelectRoute={navigateToBooking} />
        <DestinationsSection onSelectDestination={navigateToBooking} />
        <WhyChooseUsSection />
        <BookingSection prefill={bookingPrefill} prefillSeq={prefillSeq} />
        <ReviewsSection />
        <ContactSection />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
