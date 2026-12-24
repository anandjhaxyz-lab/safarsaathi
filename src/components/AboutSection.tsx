import { CheckCircle2, Compass, HeartHandshake } from 'lucide-react';
import { BUSINESS } from '../config/business';

const PILLARS = [
  {
    icon: HeartHandshake,
    title: 'Personal Accountability',
    description:
      'Every ride is coordinated directly with our Deoghar team — no automated call centres or confusing handoffs.',
  },
  {
    icon: Compass,
    title: 'Rooted in Sacred Routes',
    description:
      'Purpose-built around Deoghar to Basukinath darshan, local temple visits, and peaceful family pilgrimage schedules.',
  },
  {
    icon: CheckCircle2,
    title: 'Growing with Integrity',
    description:
      'Starting thoughtfully with one new 2026 Ertiga CNG, with a long-term goal to expand into a trusted multi-vehicle fleet.',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="border-y border-gold-200/50 bg-ivory py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Narrative */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
              About {BUSINESS.name}
            </p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight text-forest-950 sm:text-4xl">
              Pilgrimage travel guided by care, cleanliness, and trust.
            </h2>
            <div className="gold-rule-left mt-5 w-24" aria-hidden="true" />

            <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-[17px]">
              Founded in <strong className="font-semibold text-forest-900">Deoghar, Jharkhand</strong>,{' '}
              <strong className="font-semibold text-forest-900">{BUSINESS.name}</strong> was created with a simple belief: a pilgrimage journey deserves calmness, respect, and dependable comfort from doorstep pickup to final drop.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-[17px]">
              Whether your family is travelling between Baba Baidyanath Dham and Basukinath Temple, arriving at Jasidih Junction or Deoghar Airport, or visiting nearby shrines with elders and children, our focus stays squarely on punctuality, cabin hygiene, and unhurried driving.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-[17px]">
              We are intentionally honest about where we are today: we currently operate <strong className="font-semibold text-forest-900">one carefully maintained 2026 Maruti Suzuki Ertiga CNG</strong>. As families trust us for more journeys, our goal is to grow responsibly into a multi-vehicle taxi fleet — keeping the same standard of care on every single vehicle we add.
            </p>

            {/* Quick honest business snapshot */}
            <div className="mt-8 grid grid-cols-1 gap-4 rounded-2xl border border-gold-200/80 bg-white p-5 sm:grid-cols-3 sm:p-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-700">
                  Based In
                </p>
                <p className="mt-1 font-display text-lg font-semibold text-forest-950">
                  Deoghar, Jharkhand
                </p>
              </div>
              <div className="sm:border-l sm:border-slate-100 sm:pl-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-700">
                  Current Fleet
                </p>
                <p className="mt-1 font-display text-lg font-semibold text-forest-950">
                  1 Dedicated Vehicle
                </p>
                <p className="text-xs text-slate-500">2026 Ertiga S-CNG AC</p>
              </div>
              <div className="sm:border-l sm:border-slate-100 sm:pl-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-700">
                  Fare Policy
                </p>
                <p className="mt-1 font-display text-lg font-semibold text-forest-950">
                  WhatsApp Quote
                </p>
                <p className="text-xs text-slate-500">Transparent &amp; direct</p>
              </div>
            </div>
          </div>

          {/* Right pillars */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="card-premium rounded-2xl border border-gold-200/70 bg-white p-6"
                >
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-forest-900 text-gold-300">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-xl font-semibold text-forest-950">{pillar.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
