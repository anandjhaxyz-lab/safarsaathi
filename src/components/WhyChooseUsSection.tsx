import { CalendarCheck, MessageSquareText, ShieldCheck, Sparkles, UserCheck, Wind } from 'lucide-react';
import { BUSINESS } from '../config/business';

const REASONS = [
  {
    icon: Sparkles,
    title: '2026 Ertiga S-CNG',
    description:
      'Travel in a modern, clean, well-kept 7-seater MPV with smooth CNG ride quality — never an outdated, worn-out cab.',
  },
  {
    icon: Wind,
    title: 'Rear Roof AC Comfort',
    description:
      'Effective front and roof-mounted second/third-row AC vents help children and senior family members stay cool throughout the trip.',
  },
  {
    icon: MessageSquareText,
    title: 'Direct WhatsApp Quotations',
    description:
      'No confusing apps or fake discounts. Message us your trip details and receive a clear, direct fare quotation.',
  },
  {
    icon: UserCheck,
    title: 'Respectful, Calm Travel',
    description:
      'Pilgrimage journeys deserve patience. We keep driving smooth, unhurried, and considerate around temple timings and elders.',
  },
  {
    icon: CalendarCheck,
    title: 'Clear Trip Confirmation',
    description:
      'Your pickup point, date, passenger count, and one-way or round-trip plan are confirmed clearly in writing on WhatsApp.',
  },
  {
    icon: ShieldCheck,
    title: 'Personal Accountability',
    description:
      'Operating 1 dedicated vehicle lets us take direct responsibility for cleanliness, readiness, and your family’s comfort.',
  },
];

export function WhyChooseUsSection() {
  return (
    <section id="why-us" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
            Why Choose {BUSINESS.name}
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-forest-950 sm:text-4xl">
            Quiet dependability on every kilometre
          </h2>
          <div className="gold-rule mx-auto mt-5 w-32" aria-hidden="true" />
          <p className="mt-4 text-base text-slate-600">
            We do not rely on exaggerated promises or inflated numbers — only clean travel standards you can feel the moment you step inside.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div
                key={reason.title}
                className="card-premium relative rounded-2xl border border-gold-200/75 bg-ivory/60 p-6 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-forest-900 shadow-sm ring-1 ring-gold-200/90">
                    <Icon className="h-5 w-5 text-forest-900" aria-hidden="true" />
                  </span>
                  <span className="font-display text-lg font-semibold text-gold-500/70">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-semibold text-forest-950">{reason.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{reason.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
