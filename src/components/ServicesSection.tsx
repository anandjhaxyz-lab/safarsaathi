import { ArrowUpRight, Compass, Landmark, Plane, Route, Users } from 'lucide-react';
import { SERVICES } from '../data/services';
import type { BookingPrefill, ServiceItem } from '../types';

interface ServicesSectionProps {
  onSelectService: (prefill: BookingPrefill) => void;
}

const SERVICE_ICONS: Record<ServiceItem['icon'], typeof Route> = {
  route: Route,
  temple: Landmark,
  plane: Plane,
  users: Users,
  compass: Compass,
};

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="border-t border-gold-200/50 bg-ivory py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
            Our Taxi Services
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-forest-950 sm:text-4xl">
            Dedicated rides for every Deoghar pilgrimage need
          </h2>
          <div className="gold-rule mx-auto mt-5 w-32" aria-hidden="true" />
          <p className="mt-4 text-base text-slate-600">
            Select a service below to pre-fill your trip details and request a direct fare quotation on WhatsApp.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.icon];
            return (
              <article
                key={service.id}
                className="card-premium flex flex-col rounded-2xl border border-gold-200/70 bg-white p-6 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-forest-900 text-gold-300">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-gold-50 px-3 py-1 text-[11px] font-semibold text-gold-700 ring-1 ring-gold-200">
                    {service.preset.tripType === 'round-trip' ? 'Round-Trip Ready' : 'One-Way Ready'}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-semibold text-forest-950">{service.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{service.summary}</p>

                <ul className="mt-5 space-y-1.5 border-t border-slate-100 pt-4 text-xs font-medium text-slate-700">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-gold-500" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() =>
                    onSelectService({
                      pickup: service.preset.pickup,
                      destination: service.preset.destination,
                      tripType: service.preset.tripType,
                    })
                  }
                  className="mt-6 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-forest-900 underline decoration-gold-500/70 decoration-1 underline-offset-4 transition hover:text-forest-700"
                >
                  Request Quote for This Service
                  <ArrowUpRight className="h-4 w-4 text-gold-600" aria-hidden="true" />
                </button>
              </article>
            );
          })}

          {/* Clean quote-policy summary card balancing the 3-column grid */}
          <div className="flex flex-col justify-between rounded-2xl border border-forest-800 bg-forest-900 p-6 text-white sm:p-7">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-300">
                Custom Route?
              </p>
              <h3 className="mt-3 text-2xl font-semibold text-white">
                Honest fare quotes directly on WhatsApp
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-forest-100/90">
                Tell us your pickup location, destination, travel date, and passenger count. We quote clearly for one-way drops, round-trips with waiting, and family full-day plans — with no online payment required here.
              </p>
            </div>
            <a
              href="#booking"
              className="mt-6 inline-flex items-center justify-center rounded-full bg-gold-400 px-5 py-3 text-sm font-semibold text-forest-950 transition hover:bg-gold-300"
            >
              Open Booking Form
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
