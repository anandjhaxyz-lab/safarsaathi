import { useMemo, useState } from 'react';
import { ArrowUpRight, Clock, MapPin } from 'lucide-react';
import { DESTINATION_FILTERS, DESTINATIONS } from '../data/destinations';
import type { BookingPrefill, Destination } from '../types';

interface DestinationsSectionProps {
  onSelectDestination: (prefill: BookingPrefill) => void;
}

export function DestinationsSection({ onSelectDestination }: DestinationsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | Destination['category']>('all');

  const visibleDestinations = useMemo(() => {
    if (activeFilter === 'all') return DESTINATIONS;
    return DESTINATIONS.filter((d) => d.category === activeFilter);
  }, [activeFilter]);

  return (
    <section
      id="destinations"
      className="border-t border-gold-200/50 bg-ivory py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
              Popular Pilgrimage Destinations
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-forest-950 sm:text-4xl">
              Explore sacred sites around Deoghar &amp; beyond
            </h2>
            <p className="mt-3 text-base text-slate-600">
              From Baba Baidyanath Dham and Basukinath to serene hillside shrines and transit hubs — tap any destination to pre-fill your WhatsApp quote request.
            </p>
          </div>

          {/* Filter pills */}
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter pilgrimage destinations"
          >
            {DESTINATION_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    isSelected
                      ? 'bg-forest-900 text-white shadow-sm'
                      : 'border border-gold-200/80 bg-white text-slate-700 hover:border-forest-900/35 hover:text-forest-900'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Destinations grid */}
        <div className={`mt-10 grid w-full min-w-0 grid-cols-1 gap-7 sm:grid-cols-2 ${visibleDestinations.length === 1 ? 'lg:grid-cols-1' : visibleDestinations.length <= 4 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'}`}>
          {visibleDestinations.map((dest) => (
            <article
              key={dest.id}
              className={`card-premium group flex w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-gold-200/75 bg-white ${visibleDestinations.length === 1 ? 'lg:flex-row' : ''}`}
            >
              <div className={`relative aspect-[5/4] w-full overflow-hidden bg-sand ${visibleDestinations.length === 1 ? 'lg:aspect-auto lg:min-h-[430px] lg:w-1/2' : ''}`}>
                <img
                  src={dest.image}
                  alt={dest.imageAlt}
                  className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-[1.03]"
                  loading="lazy"
                  width={640}
                  height={480}
                />
                <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-forest-950 shadow-sm backdrop-blur-sm">
                  {dest.significance}
                </span>
              </div>

              <div className={`flex flex-1 flex-col p-6 sm:p-8 ${visibleDestinations.length === 1 ? 'lg:w-1/2 lg:justify-center' : ''}`}>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-700">
                  {dest.subtitle}
                </p>
                <h3 className="mt-1 text-xl font-semibold text-forest-950">{dest.name}</h3>

                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-slate-600">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-forest-800" aria-hidden="true" />
                    {dest.distanceFromDeoghar}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
                    {dest.approxDuration}
                  </span>
                </div>

                <p className="mt-3.5 text-sm leading-relaxed text-slate-600">{dest.description}</p>

                <button
                  type="button"
                  onClick={() =>
                    onSelectDestination({
                      pickup: dest.recommendedPickup ?? 'Deoghar Town',
                      destination: dest.name,
                      tripType: dest.defaultTripType,
                    })
                  }
                  className="mt-auto inline-flex items-center gap-1.5 self-start pt-5 text-sm font-semibold text-forest-900 underline decoration-gold-500/70 underline-offset-4 transition hover:text-forest-700"
                >
                  Select for Booking
                  <ArrowUpRight className="h-4 w-4 text-gold-600" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-slate-500">
          Approximate distances are measured from Deoghar town center; travel times may vary during Shravan and major festival days.
        </p>
      </div>
    </section>
  );
}
