import { ArrowUpRight, MapPin, MessageSquareText, PhoneCall } from 'lucide-react';
import { BUSINESS } from '../config/business';
import { buildQuickWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

export function ContactSection() {
  const directWaUrl = buildQuickWhatsAppUrl({
    contextLine: 'Hello! I would like to ask about taxi availability and fare quotations in Deoghar.',
  });

  const routeLinks = [
    {
      label: 'Deoghar to Basukinath (Round-Trip)',
      url: buildQuickWhatsAppUrl({
        pickup: 'Deoghar Town',
        destination: 'Basukinath Temple',
        tripType: 'round-trip',
      }),
    },
    {
      label: 'Deoghar to Basukinath (One-Way)',
      url: buildQuickWhatsAppUrl({
        pickup: 'Deoghar Town',
        destination: 'Basukinath Temple',
        tripType: 'one-way',
      }),
    },
    {
      label: 'Deoghar Local Darshan Tour',
      url: buildQuickWhatsAppUrl({
        pickup: 'Deoghar Town',
        destination: 'Deoghar Local Darshan',
        tripType: 'round-trip',
      }),
    },
    {
      label: 'Deoghar Airport / Jasidih Jn Transfer',
      url: buildQuickWhatsAppUrl({
        pickup: 'Jasidih Junction / Deoghar Airport',
        destination: 'Deoghar Town',
        tripType: 'one-way',
      }),
    },
  ];

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-forest-950 py-16 text-white sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-0 h-80 w-80 rounded-full bg-gold-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-forest-700/25 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
              Contact Us
            </p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Planning your Deoghar or Basukinath trip?
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-forest-100/85">
              Reach <strong className="font-semibold text-white">{BUSINESS.name}</strong> directly on WhatsApp for vehicle availability and honest fare quotations for our 2026 Maruti Suzuki Ertiga CNG.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest-900 text-gold-300 ring-1 ring-gold-300/30">
                  <WhatsAppIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-300">
                    WhatsApp Booking &amp; Quotations
                  </p>
                  <a
                    href={directWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-block text-xl font-semibold text-white transition hover:text-gold-200"
                  >
                    {BUSINESS.whatsappDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest-900 text-gold-300 ring-1 ring-gold-300/30">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-300">
                    Service Location
                  </p>
                  <p className="mt-0.5 text-base font-medium text-white">{BUSINESS.location}</p>
                  <p className="text-xs text-forest-100/75">
                    Primary corridor: Deoghar &harr; Basukinath &amp; nearby pilgrimage sites
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest-900 text-gold-300 ring-1 ring-gold-300/30">
                  <MessageSquareText className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-300">
                    Fare Policy
                  </p>
                  <p className="mt-0.5 max-w-md text-sm text-forest-100/80">
                    All fares are quoted directly via WhatsApp based on route, date, and trip type.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={directWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-400 px-7 py-3.5 text-sm font-semibold text-forest-950 transition hover:bg-gold-300"
              >
                <WhatsAppIcon className="h-4.5 w-4.5" />
                Message on WhatsApp
              </a>
              <a
                href={`tel:+${BUSINESS.whatsappNumberE164}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-gold-300 hover:bg-white/10"
              >
                <PhoneCall className="h-4 w-4 text-gold-300" aria-hidden="true" />
                Call {BUSINESS.whatsappDisplay}
              </a>
            </div>
          </div>

          {/* Quick route quotation shortcuts */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-forest-800 bg-forest-900/70 p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
                Quick WhatsApp Inquiries
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                Tap a route for an instant pre-filled chat
              </h3>
              <ul className="mt-6 divide-y divide-forest-800">
                {routeLinks.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between py-4 text-sm font-medium text-forest-50 transition hover:text-gold-200 sm:text-[15px]"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight
                        className="h-4 w-4 text-gold-300 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-5 rounded-xl bg-forest-950/70 px-4 py-3 text-xs leading-relaxed text-forest-100/75">
                Please share your travel date and passenger count in the chat so we can confirm availability for our 2026 Maruti Suzuki Ertiga CNG quickly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
