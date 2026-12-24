import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { WhatsAppIcon } from './WhatsAppIcon';
import { BUSINESS } from '../config/business';
import { buildQuickWhatsAppUrl } from '../utils/whatsapp';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Our Vehicle', href: '#vehicle' },
  { label: 'Services', href: '#services' },
  { label: 'Basukinath', href: '#basukinath' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const directWaUrl = buildQuickWhatsAppUrl();

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_10px_30px_-20px_rgba(15,61,46,0.22)] border-b border-gold-200/70'
          : 'bg-white border-b border-slate-100'
      }`}
    >
      {/* Subtle top accent bar */}
      <div className="bg-forest-900 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-1.5 text-[11px] sm:px-6 lg:px-8">
          <p className="truncate font-medium tracking-wide text-forest-50">
            <span className="text-gold-300">Deoghar &harr; Basukinath</span>
            <span className="hidden sm:inline">
              <span className="mx-2 text-gold-400/60">&bull;</span>
              2026 Maruti Suzuki Ertiga CNG (7-Seater AC)
            </span>
          </p>
          <a
            href={directWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 font-semibold text-gold-200 transition hover:text-white"
          >
            WhatsApp: {BUSINESS.whatsappDisplay}
          </a>
        </div>
      </div>

      {/* Main navbar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={() => setMenuOpen(false)}
          className="rounded-lg focus-visible:outline-gold-500"
          aria-label="SafarSaathi - Back to top"
        >
          <BrandMark compact />
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-700 transition hover:text-forest-900 relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-gold-500 after:transition-all hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#booking"
            className="rounded-full border border-forest-900/20 px-4 py-2 text-sm font-semibold text-forest-900 transition hover:border-forest-900 hover:bg-forest-50"
          >
            Book a Ride
          </a>
          <a
            href={directWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-forest-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-forest-800"
          >
            <WhatsAppIcon className="h-4 w-4 text-gold-300" />
            WhatsApp
          </a>
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={directWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Book on WhatsApp"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-forest-900 text-gold-300 transition hover:bg-forest-800"
          >
            <WhatsAppIcon className="h-4.5 w-4.5" />
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-forest-900 transition hover:bg-forest-50"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-gold-200/60 bg-white px-4 pb-6 pt-3 shadow-xl lg:hidden"
        >
          <div className="flex flex-col divide-y divide-slate-100">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between py-3.5 text-[15px] font-medium text-slate-800 transition hover:text-forest-900"
              >
                <span>{link.label}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-gold-400" aria-hidden="true" />
              </a>
            ))}
          </div>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <a
              href="#booking"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center justify-center rounded-full border border-forest-900 px-5 py-3 text-sm font-semibold text-forest-900 transition hover:bg-forest-50"
            >
              Fill Booking Form
            </a>
            <a
              href={directWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-forest-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-forest-800"
            >
              <WhatsAppIcon className="h-4 w-4 text-gold-300" />
              Book on WhatsApp
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
