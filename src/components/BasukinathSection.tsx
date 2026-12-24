import { ArrowRight, Clock, Navigation, Repeat, Route } from 'lucide-react';
import type { BookingPrefill } from '../types';
import { buildQuickWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface BasukinathSectionProps {
  onSelectRoute: (prefill: BookingPrefill) => void;
}

export function BasukinathSection({ onSelectRoute }: BasukinathSectionProps) {
  const oneWayWaUrl = buildQuickWhatsAppUrl({
    pickup: 'Deoghar Town',
    destination: 'Basukinath Temple',
    tripType: 'one-way',
    vehicleName: 'Maruti Suzuki Ertiga 2026',
    contextLine: 'I would like a fare quotation for a ONE-WAY Deoghar to Basukinath taxi.',
  });

  const roundTripWaUrl = buildQuickWhatsAppUrl({
    pickup: 'Deoghar Town',
    destination: 'Basukinath Temple',
    tripType: 'round-trip',
    vehicleName: 'Maruti Suzuki Ertiga 2026',
    contextLine:
      'I would like a fare quotation for a ROUND-TRIP Deoghar to Basukinath darshan taxi with waiting.',
  });

  return (
    <section id="basukinath" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-gold-200/80 bg-forest-950 text-white shadow-[0_30px_70px_-30px_rgba(8,35,26,0.45)]">
          {/* Scenic wide banner header */}
          <div className="relative h-64 overflow-hidden sm:h-80 lg:h-96">
            <img
              src="/images/basukinath-route.jpg"
              alt="Peaceful morning highway drive from Deoghar to Basukinath through green hills of Jharkhand"
              className="h-full w-full object-cover object-center"
              loading="lazy"
              width={1280}
              height={720}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/45 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 lg:p-12">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold-300/60 bg-forest-950/75 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-gold-300 backdrop-blur-sm">
                Signature Route
              </span>
              <h2 className="mt-3 max-w-3xl text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
                Deoghar to Basukinath Taxi Service
              </h2>
            </div>
          </div>

          {/* Content & route options */}
          <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:gap-10 lg:p-12">
            <div className="lg:col-span-6">
              <p className="text-base leading-relaxed text-forest-100/95 sm:text-[17px]">
                In the spiritual tradition of Baba Dham, a pilgrimage to{' '}
                <strong className="font-semibold text-white">Baba Baidyanath Jyotirlinga</strong> is considered complete only after offering sacred water (<span className="italic">Jal</span>) at{' '}
                <strong className="font-semibold text-white">Basukinath Temple</strong>.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-forest-100/80 sm:text-[15px]">
                SafarSaathi offers calm, private AC travel along the Dumka Road corridor (via Jarmundi) in our 2026 Maruti Suzuki Ertiga CNG — giving your family plenty of breathing room for morning aarti, elderly passengers, and unhurried darshan.
              </p>

              {/* Verified route metrics */}
              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-forest-800 bg-forest-900/70 p-4">
                  <Route className="h-4 w-4 text-gold-300" aria-hidden="true" />
                  <p className="mt-2 text-lg font-semibold text-white">42–45 km</p>
                  <p className="text-xs text-forest-100/75">Road distance (one-way)</p>
                </div>
                <div className="rounded-2xl border border-forest-800 bg-forest-900/70 p-4">
                  <Clock className="h-4 w-4 text-gold-300" aria-hidden="true" />
                  <p className="mt-2 text-lg font-semibold text-white">1 – 1.5 hrs</p>
                  <p className="text-xs text-forest-100/75">Typical drive time*</p>
                </div>
                <div className="rounded-2xl border border-forest-800 bg-forest-900/70 p-4">
                  <Navigation className="h-4 w-4 text-gold-300" aria-hidden="true" />
                  <p className="mt-2 text-lg font-semibold text-white">Dumka Rd</p>
                  <p className="text-xs text-forest-100/75">Via Jarmundi corridor</p>
                </div>
              </div>
              <p className="mt-3 text-[11px] text-forest-100/60">
                *Actual travel time depends on road conditions and festival/Shravan crowd movement.
              </p>
            </div>

            {/* Two booking option cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6 lg:grid-cols-1">
              <div className="rounded-2xl border border-gold-300/35 bg-forest-900/80 p-5 sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-300">
                      Most Preferred by Families
                    </p>
                    <h3 className="mt-1.5 flex items-center gap-2 text-xl font-semibold text-white">
                      <Repeat className="h-4.5 w-4.5 text-gold-300" aria-hidden="true" />
                      Round-Trip Darshan with Waiting
                    </h3>
                    <p className="mt-2 text-sm text-forest-100/80">
                      Pickup in Deoghar, comfortable drive to Basukinath, patient waiting while you complete darshan, and smooth return drop to your hotel, station, or airport.
                    </p>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  <a
                    href={roundTripWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-gold-400 px-5 py-2.5 text-xs font-semibold text-forest-950 transition hover:bg-gold-300 sm:text-sm"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    WhatsApp Quote
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      onSelectRoute({
                        pickup: 'Deoghar Town',
                        destination: 'Basukinath Temple',
                        tripType: 'round-trip',
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-2.5 text-xs font-semibold text-white transition hover:border-gold-300 hover:bg-white/10 sm:text-sm"
                  >
                    Pre-fill Form
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-forest-700 bg-forest-900/50 p-5 sm:p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-forest-100/75">
                  Direct Point-to-Point
                </p>
                <h3 className="mt-1.5 text-xl font-semibold text-white">
                  One-Way Deoghar &rarr; Basukinath Drop
                </h3>
                <p className="mt-2 text-sm text-forest-100/80">
                  Ideal for devotees continuing onward toward Dumka, Rampurhat, or Tarapith, or staying overnight near Basukinath Temple.
                </p>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  <a
                    href={oneWayWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-forest-950 transition hover:bg-gold-50 sm:text-sm"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-forest-900" />
                    WhatsApp Quote
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      onSelectRoute({
                        pickup: 'Deoghar Town',
                        destination: 'Basukinath Temple',
                        tripType: 'one-way',
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-2.5 text-xs font-semibold text-white transition hover:border-gold-300 hover:bg-white/10 sm:text-sm"
                  >
                    Pre-fill Form
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
