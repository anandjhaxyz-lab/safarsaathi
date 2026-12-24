import { useState } from 'react';
import { Check, Info, Users, Fuel, Wind, Calendar } from 'lucide-react';
import type { Vehicle } from '../types';
import { buildQuickWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface VehicleCardProps {
  vehicle: Vehicle;
  variant?: 'spotlight' | 'grid';
  onSelectForBooking: (vehicleId: string) => void;
}

export function VehicleCard({
  vehicle,
  variant = 'grid',
  onSelectForBooking,
}: VehicleCardProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const currentImage = vehicle.images[activeImageIndex] ?? vehicle.images[0];

  const vehicleWaUrl = buildQuickWhatsAppUrl({
    vehicleName: vehicle.name,
    destination: 'Basukinath Temple',
    contextLine: `I would like to book the ${vehicle.name} (${vehicle.seatingCapacity}-seater, ${vehicle.fuel}) and request a fare quotation.`,
  });

  if (variant === 'spotlight') {
    return (
      <article className="overflow-hidden rounded-3xl border border-gold-200/80 bg-white shadow-[0_24px_55px_-28px_rgba(15,61,46,0.18)]">
        <div className="grid lg:grid-cols-12">
          {/* Image Gallery side */}
          <div className="flex flex-col bg-ivory lg:col-span-6">
            <div className="relative aspect-[4/3] w-full flex-1 overflow-hidden">
              <img
                src={currentImage.src}
                alt={currentImage.alt}
                className="h-full w-full object-cover object-center transition duration-500"
                loading="lazy"
                width={960}
                height={720}
              />
              <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-forest-900/95 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold-300" aria-hidden="true" />
                  {vehicle.status === 'available' ? 'Available Now' : 'Coming Soon'}
                </span>
                <span className="rounded-full border border-gold-300/80 bg-white/95 px-3 py-1 text-xs font-semibold text-forest-950 backdrop-blur-sm">
                  {vehicle.category} &bull; {vehicle.fuel}
                </span>
              </div>
            </div>

            {/* Thumbnail / view switcher */}
            {vehicle.images.length > 1 && (
              <div className="flex items-center gap-2 border-t border-gold-200/60 bg-white px-4 py-3 sm:px-6">
                {vehicle.images.map((img, idx) => {
                  const isActive = idx === activeImageIndex;
                  return (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setActiveImageIndex(idx)}
                      aria-pressed={isActive}
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                        isActive
                          ? 'bg-forest-900 text-white'
                          : 'border border-slate-200 bg-white text-slate-700 hover:border-gold-400 hover:text-forest-900'
                      }`}
                    >
                      {img.label}
                    </button>
                  );
                })}
                <span className="ml-auto hidden text-[11px] text-slate-500 sm:inline">
                  Switch cabin view
                </span>
              </div>
            )}
          </div>

          {/* Details side */}
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
                Current Flagship Vehicle
              </p>
              <h3 className="mt-2 text-2xl font-semibold text-forest-950 sm:text-3xl">
                {vehicle.name}
              </h3>
              <p className="mt-2 text-sm font-medium text-forest-800">{vehicle.tagline}</p>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                {vehicle.description}
              </p>

              {/* Spec grid */}
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {vehicle.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="rounded-xl border border-gold-200/70 bg-ivory px-3.5 py-2.5"
                  >
                    <p className="text-[11px] font-medium text-slate-500">{spec.label}</p>
                    <p className="mt-0.5 text-sm font-semibold text-forest-950">{spec.value}</p>
                  </div>
                ))}
              </div>

              {/* Highlights */}
              <ul className="mt-6 space-y-2.5">
                {vehicle.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <span className="mt-0.5 inline-flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-forest-50 text-forest-900 ring-1 ring-forest-900/15">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Honest CNG luggage guidance */}
              <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-gold-300/70 bg-gold-50/70 px-4 py-3 text-xs leading-relaxed text-slate-700">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-700" aria-hidden="true" />
                <p>
                  <strong className="font-semibold text-forest-950">Luggage Tip:</strong>{' '}
                  {vehicle.luggageNote}
                </p>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-7 flex flex-col gap-3 border-t border-slate-100 pt-6 sm:flex-row">
              <button
                type="button"
                onClick={() => onSelectForBooking(vehicle.id)}
                className="inline-flex flex-1 items-center justify-center rounded-full border border-forest-900 px-5 py-3 text-sm font-semibold text-forest-900 transition hover:bg-forest-50"
              >
                Select in Booking Form
              </button>
              <a
                href={vehicleWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-forest-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-forest-800"
              >
                <WhatsAppIcon className="h-4 w-4 text-gold-300" />
                Get Fare on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </article>
    );
  }

  // Scalable multi-vehicle grid card (activates automatically when fleet grows > 1)
  return (
    <article className="card-premium flex flex-col overflow-hidden rounded-2xl border border-gold-200/80 bg-white">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#f5f5f3]">
        <img
          src={currentImage.src}
          alt={currentImage.alt}
          className="h-full w-full object-contain object-center p-2 sm:p-3"
          loading="lazy"
        />
        <div className="absolute left-3 top-3 flex items-center gap-2">
          <span className="rounded-full bg-forest-900/95 px-2.5 py-1 text-[11px] font-semibold text-white">
            {vehicle.status === 'available' ? 'Available' : 'Coming Soon'}
          </span>
          <span className="rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-forest-950">
            {vehicle.category}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-xl font-semibold text-forest-950">{vehicle.name}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{vehicle.tagline}</p>

        <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs text-slate-700">
          {vehicle.year && <span className="inline-flex items-center gap-1.5 rounded-lg bg-ivory px-2.5 py-2 font-medium">
            <Calendar className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
            {vehicle.year} Model
          </span>}
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-ivory px-2.5 py-2 font-medium">
            <Fuel className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
            {vehicle.fuel}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-ivory px-2.5 py-2 font-medium">
            <Users className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
            {vehicle.seatingCapacity} Seater
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-ivory px-2.5 py-2 font-medium">
            <Wind className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
            {vehicle.hasAC ? 'Full AC' : 'Non-AC'}
          </span>
        </div>

        <div className="mt-auto pt-5 flex flex-col gap-2">
          <button
            type="button"
            disabled={vehicle.status !== 'available'}
            onClick={() => onSelectForBooking(vehicle.id)}
            className="inline-flex w-full items-center justify-center rounded-full border border-forest-900 px-4 py-2.5 text-xs font-semibold text-forest-900 transition hover:bg-forest-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Select for Booking
          </button>
          <a
            href={vehicleWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-forest-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-forest-800"
          >
            <WhatsAppIcon className="h-3.5 w-3.5 text-gold-300" />
            WhatsApp Quote
          </a>
        </div>
      </div>
    </article>
  );
}
