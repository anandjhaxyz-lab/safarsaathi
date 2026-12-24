import { useMemo, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { VEHICLES } from '../data/vehicles';
import type { VehicleCategory } from '../types';
import { VehicleCard } from './VehicleCard';

interface VehicleSectionProps {
  onSelectVehicleForBooking: (vehicleId: string) => void;
}

export function VehicleSection({ onSelectVehicleForBooking }: VehicleSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | VehicleCategory>('all');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(VEHICLES.map((v) => v.category)));
    return unique;
  }, []);

  const filteredVehicles = useMemo(() => {
    if (selectedCategory === 'all') return VEHICLES;
    return VEHICLES.filter((v) => v.category === selectedCategory);
  }, [selectedCategory]);

  const isSingleFleet = VEHICLES.length === 1;

  return (
    <section id="vehicle" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
              {isSingleFleet ? 'Our Vehicle' : 'Our Fleet'}
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-forest-950 sm:text-4xl">
              {isSingleFleet
                ? 'Maruti Suzuki Ertiga 2026 — S-CNG'
                : 'Choose the right vehicle for your journey'}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {isSingleFleet
                ? 'Well-maintained, air-conditioned, and thoughtfully prepared for families visiting Deoghar and Basukinath. Contact us on WhatsApp for transparent fare quotations.'
                : 'Every vehicle in our fleet is maintained for clean cabins, dependable comfort, and courteous pilgrimage travel.'}
            </p>
          </div>

          {/* Automatic category filter (shown once multiple categories exist) */}
          {categories.length > 1 && (
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter vehicles by category">
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === 'all'}
                onClick={() => setSelectedCategory('all')}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  selectedCategory === 'all'
                    ? 'bg-forest-900 text-white'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-gold-400'
                }`}
              >
                All ({VEHICLES.length})
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    selectedCategory === cat
                      ? 'bg-forest-900 text-white'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-gold-400'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Scalable Vehicle Layout */}
        <div className="mt-10">
          {isSingleFleet ? (
            <VehicleCard
              vehicle={VEHICLES[0]}
              variant="spotlight"
              onSelectForBooking={onSelectVehicleForBooking}
            />
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredVehicles.map((vehicle) => (
                <VehicleCard
                  key={vehicle.id}
                  vehicle={vehicle}
                  variant="grid"
                  onSelectForBooking={onSelectVehicleForBooking}
                />
              ))}
            </div>
          )}
        </div>

        {/* Honest Future Fleet Growth Strip */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-dashed border-gold-400/70 bg-gold-50/50 px-5 py-4 sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-gold-700 ring-1 ring-gold-300/70">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold text-forest-950">
                Our Available Vehicles
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                Our currently available fleet includes the Ertiga, Innova Crysta, Dzire and Tata Zest. Select a vehicle to request its fare and availability on WhatsApp.
              </p>
            </div>
          </div>
          <a
            href="#booking"
            className="shrink-0 text-xs font-semibold text-forest-900 underline decoration-gold-500 underline-offset-4 transition hover:text-forest-700"
          >
            Check date availability &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}
