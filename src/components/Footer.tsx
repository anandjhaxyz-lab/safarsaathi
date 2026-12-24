import { BrandMark } from './BrandMark';
import { BUSINESS } from '../config/business';
import { buildQuickWhatsAppUrl } from '../utils/whatsapp';

const FOOTER_NAV = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Our Vehicle', href: '#vehicle' },
  { label: 'Taxi Services', href: '#services' },
  { label: 'Deoghar to Basukinath', href: '#basukinath' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'Book a Ride', href: '#booking' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const waUrl = buildQuickWhatsAppUrl();

  return (
    <footer className="border-t border-gold-200/60 bg-white py-12 text-slate-600">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#home" aria-label="SafarSaathi - Home">
              <BrandMark showTagline />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600">
              Trusted Deoghar taxi service offering calm, AC 7-seater CNG travel for Deoghar to Basukinath, Baba Baidyanath Dham, and nearby pilgrimage destinations in Jharkhand.
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-700">
              Quick Links
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {FOOTER_NAV.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition hover:text-forest-900 hover:underline decoration-gold-500 underline-offset-4"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-700">
              Booking Info
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li className="font-medium text-forest-950">{BUSINESS.location}</li>
              <li>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-forest-900 transition hover:text-forest-700"
                >
                  WhatsApp: {BUSINESS.whatsappDisplay}
                </a>
              </li>
              <li className="text-xs text-slate-500">
                2026 Maruti Suzuki Ertiga CNG &bull; 7 Seater AC
              </li>
              <li className="text-xs text-slate-500">
                Fare quotes via WhatsApp only.
              </li>
            </ul>
          </div>
        </div>

        <div className="gold-rule mt-10" aria-hidden="true" />

        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>&copy; 2026 {BUSINESS.name}. All rights reserved.</p>
          <p className="text-slate-500">
            Deoghar Taxi Service &bull; Deoghar to Basukinath Taxi &bull; Deoghar Ertiga Booking
          </p>
        </div>
      </div>
    </footer>
  );
}
