import { useState } from 'react';
import { ArrowDownRight, MapPin, ShieldCheck, Users, Wind, Fuel } from 'lucide-react';
import { BUSINESS } from '../config/business';
import { buildQuickWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Hero() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const heroWaUrl = buildQuickWhatsAppUrl({
    pickup: 'Deoghar',
    destination: 'Basukinath Temple',
    contextLine: 'I would like to book the 2026 Maruti Suzuki Ertiga CNG and request a fare quotation.',
  });

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white py-7 sm:py-12 lg:py-14"
    >
      {/* Subtle ivory atmospheric wash on the right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-full bg-[radial-gradient(ellipse_at_top_right,_rgba(201,164,92,0.09),_transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-forest-50 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Left copy column */}
          <div className="min-w-0">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-300/80 bg-gold-50 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-gold-700">
              <MapPin className="h-3.5 w-3.5 text-forest-900" aria-hidden="true" />
              <span>Deoghar, Jharkhand &bull; Pilgrimage &amp; Family Taxi</span>
            </div>

            <h1 className="mt-4 text-[2rem] font-semibold leading-[1.12] tracking-tight text-forest-950 sm:mt-6 sm:text-5xl lg:text-[3.5rem]">
              Deoghar Taxi Service &amp;{' '}
              <span className="italic text-forest-800">Pilgrimage Travel</span>
            </h1>

            <p className="mt-4 font-display text-lg font-medium text-gold-700 sm:text-xl">
              &ldquo;{BUSINESS.tagline}&rdquo;
            </p>

            <div className="mt-5 grid grid-cols-2 gap-2.5 lg:hidden">
              <a href={heroWaUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-forest-900 px-3 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-forest-800">
                <WhatsAppIcon className="h-5 w-5 shrink-0 text-gold-300" />
                Book Now
              </a>
              <a href="#vehicle" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-forest-900/25 bg-white px-3 py-3 text-sm font-semibold text-forest-900 transition hover:border-gold-500 hover:bg-gold-50/60">
                Our Fleet
                <ArrowDownRight className="h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
              </a>
            </div>
            <div className="mt-5 overflow-hidden rounded-2xl border border-gold-200/80 bg-ivory shadow-[0_16px_36px_-22px_rgba(15,61,46,0.35)] lg:hidden">
              <div className="relative aspect-[5/4] w-full overflow-hidden">
                <img src="/images/hero-ertiga.jpg" alt="White Maruti Suzuki Ertiga taxi on a scenic road near Deoghar" className="h-full w-full object-contain object-center" width={1280} height={1024} fetchPriority="high" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-950/75 to-transparent px-4 pb-3 pt-8 text-white">
                  <p className="font-display text-xl font-semibold">Travel in comfort.</p>
                  <p className="mt-0.5 text-[11px] font-medium text-gold-100">7 Seater · AC · CNG</p>
                </div>
              </div>
            </div>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-slate-600 sm:mt-5 sm:text-[17px]">
              Travel peacefully from <strong className="font-semibold text-forest-900">Deoghar to Basukinath</strong>, Baba Baidyanath Dham, and nearby sacred destinations in our clean, well-maintained{' '}
              <strong className="font-semibold text-forest-900">2026 Maruti Suzuki Ertiga CNG</strong> — a spacious 7-seater AC taxi built for calm, family-first journeys.
            </p>

            {/* Primary CTA group */}
            <div className="mt-6 hidden flex-col gap-3 sm:mt-8 lg:flex lg:flex-row lg:items-center">
              <a
                href={heroWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-forest-900 px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_14px_30px_-12px_rgba(15,61,46,0.5)] transition hover:bg-forest-800"
              >
                <WhatsAppIcon className="h-5 w-5 text-gold-300" />
                Book on WhatsApp
              </a>
              <a
                href="#vehicle"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-forest-900/25 bg-white px-7 py-3.5 text-[15px] font-semibold text-forest-900 transition hover:border-gold-500 hover:bg-gold-50/60"
              >
                Our Fleet
                <ArrowDownRight className="h-4 w-4 text-gold-600" aria-hidden="true" />
              </a>
            </div>

            <p className="mt-4 text-xs font-medium text-slate-500">
              No online payment on this website &bull; Direct fare quotations on WhatsApp ({BUSINESS.whatsappDisplay})
            </p>

            {/* Subtle trust attributes */}
            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-gold-200/70 pt-5 sm:mt-9 sm:grid-cols-4 sm:gap-4 sm:pt-7">
              <div className="flex flex-col gap-1">
                <Users className="h-4 w-4 text-gold-600" aria-hidden="true" />
                <span className="text-sm font-semibold text-forest-950">7 Seater</span>
                <span className="text-xs text-slate-500">3-row family MPV</span>
              </div>
              <div className="flex flex-col gap-1">
                <Fuel className="h-4 w-4 text-gold-600" aria-hidden="true" />
                <span className="text-sm font-semibold text-forest-950">CNG Fuel</span>
                <span className="text-xs text-slate-500">2026 Ertiga S-CNG</span>
              </div>
              <div className="flex flex-col gap-1">
                <Wind className="h-4 w-4 text-gold-600" aria-hidden="true" />
                <span className="text-sm font-semibold text-forest-950">Full AC</span>
                <span className="text-xs text-slate-500">Rear roof vents</span>
              </div>
              <div className="flex flex-col gap-1">
                <ShieldCheck className="h-4 w-4 text-gold-600" aria-hidden="true" />
                <span className="text-sm font-semibold text-forest-950">Direct Care</span>
                <span className="text-xs text-slate-500">No middlemen</span>
              </div>
            </div>
          </div>

          {/* Right visual showcase column */}
          <div className="min-w-0 hidden lg:block">
            <div className="relative [perspective:1400px]">
              {/* Subtle gold corner frame accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-3 -right-3 hidden h-28 w-28 rounded-br-3xl border-b-2 border-r-2 border-gold-400/70 sm:block"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-3 -top-3 hidden h-24 w-24 rounded-tl-3xl border-l-2 border-t-2 border-forest-900/20 sm:block"
              />

              <div
                onPointerMove={(event) => {
                  if (event.pointerType !== 'mouse') return;
                  const rect = event.currentTarget.getBoundingClientRect();
                  const x = (event.clientX - rect.left) / rect.width - 0.5;
                  const y = (event.clientY - rect.top) / rect.height - 0.5;
                  setTilt({ x: y * -5, y: x * 7 });
                }}
                onPointerLeave={() => setTilt({ x: 0, y: 0 })}
                style={{
                  transform: `perspective(1400px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateZ(0)`,
                  transition: 'transform 220ms ease-out',
                  transformStyle: 'preserve-3d',
                }}
                className="group relative overflow-hidden rounded-[2rem] border border-gold-200/80 bg-ivory shadow-[0_28px_70px_-30px_rgba(15,61,46,0.32)] will-change-transform"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden sm:aspect-[16/9]">
                  <img
                    src="/images/hero-ertiga.jpg"
                    alt="Pearl white 2026 Maruti Suzuki Ertiga CNG 7-seater AC taxi in Deoghar, Jharkhand"
                    className="h-full w-full bg-sand object-contain object-center p-1 sm:p-2 transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                    width={1280}
                    height={720}
                    fetchPriority="high"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-forest-950/75 via-forest-950/15 to-transparent p-5 sm:p-7">
                    <div className="text-white drop-shadow-md">
                      <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold-200">Your Deoghar journey</p>
                      <p className="mt-1 font-display text-2xl font-semibold sm:text-3xl">Travel in comfort.</p>
                    </div>
                    <span className="mb-1 rounded-full border border-white/30 bg-white/15 px-3 py-1.5 text-[11px] font-semibold text-white shadow-lg backdrop-blur-md">7 Seater · AC · CNG</span>
                  </div>
                </div>

                {/* Clean editorial caption footer inside card */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-gold-200/60 bg-white px-5 py-4 sm:px-6">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-700">
                      Featured Vehicle
                    </p>
                    <p className="mt-0.5 font-display text-lg font-semibold text-forest-950">
                      Maruti Suzuki Ertiga 2026
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-forest-50 px-3 py-1 text-xs font-semibold text-forest-900 ring-1 ring-forest-900/10">
                      <span className="h-2 w-2 rounded-full bg-emerald-600" aria-hidden="true" />
                      Available in Deoghar
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
