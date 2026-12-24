import { buildQuickWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

export function FloatingWhatsApp() {
  const floatingWaUrl = buildQuickWhatsAppUrl({
    contextLine: 'Hello! I would like to book the 2026 Ertiga CNG taxi in Deoghar and request a fare quote.',
  });

  return (
    <div className="fixed bottom-4 right-3 z-40 sm:bottom-6 sm:right-6">
      <a
        href={floatingWaUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Book SafarSaathi taxi on WhatsApp (+91 6299 262 414)"
        className="wa-pulse group inline-flex items-center gap-2 rounded-full border border-gold-300/80 bg-forest-900 px-3.5 py-3 text-white shadow-[0_18px_36px_-12px_rgba(8,35,26,0.65)] transition hover:scale-[1.03] hover:bg-forest-800 sm:gap-2.5 sm:px-5 sm:py-3.5"
      >
        <WhatsAppIcon className="h-5 w-5 shrink-0 text-gold-300" />
        <span className="hidden text-sm font-semibold tracking-wide sm:inline">
          Book on WhatsApp
        </span>
        <span className="text-xs font-semibold sm:hidden">Book</span>
      </a>
    </div>
  );
}
