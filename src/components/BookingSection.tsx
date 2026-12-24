import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  Info,
  ShieldCheck,
} from 'lucide-react';
import {
  BUSINESS,
  QUICK_DESTINATION_OPTIONS,
  QUICK_PICKUP_OPTIONS,
} from '../config/business';
import { getAvailableVehicles, getDefaultVehicle } from '../data/vehicles';
import type { BookingErrors, BookingFormValues, BookingPrefill, TripType } from '../types';
import {
  buildWhatsAppBookingMessage,
  buildWhatsAppUrl,
  getLocalTodayISO,
} from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface BookingSectionProps {
  prefill: BookingPrefill | null;
  prefillSeq: number;
}

const STEPS = [
  {
    step: '01',
    title: 'Share Your Trip Details',
    description:
      'Enter your name, pickup point, destination, travel date, passenger count, and one-way or round-trip preference.',
  },
  {
    step: '02',
    title: 'Send on WhatsApp',
    description:
      'Clicking the button opens WhatsApp with your formatted booking inquiry ready to send to +91 6299 262 414.',
  },
  {
    step: '03',
    title: 'Get Fare Quotation',
    description:
      'We reply directly with vehicle availability and a clear fare quotation tailored to your route and schedule.',
  },
  {
    step: '04',
    title: 'Travel Calmly & Comfortably',
    description:
      'Once confirmed, your selected vehicle arrives at the agreed pickup point. No online payment is required on this website.',
  },
];

export function BookingSection({ prefill, prefillSeq }: BookingSectionProps) {
  const availableVehicles = useMemo(() => getAvailableVehicles(), []);
  const defaultVehicle = useMemo(() => getDefaultVehicle(), []);
  const todayISO = useMemo(() => getLocalTodayISO(), []);

  const [values, setValues] = useState<BookingFormValues>({
    customerName: '',
    pickup: 'Deoghar Town',
    destination: 'Basukinath Temple',
    travelDate: '',
    passengers: '4',
    tripType: 'round-trip',
    vehicleId: defaultVehicle.id,
    notes: '',
  });

  const [errors, setErrors] = useState<BookingErrors>({});
  const [showPreview, setShowPreview] = useState(false);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const pickupRef = useRef<HTMLInputElement>(null);
  const destinationRef = useRef<HTMLInputElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);
  const passengersRef = useRef<HTMLInputElement>(null);

  // Sync external pre-fills (from destination, service, Basukinath, or vehicle cards)
  useEffect(() => {
    if (!prefill) return;
    setValues((prev) => ({
      ...prev,
      pickup: prefill.pickup ?? prev.pickup,
      destination: prefill.destination ?? prev.destination,
      tripType: prefill.tripType ?? prev.tripType,
      vehicleId: prefill.vehicleId ?? prev.vehicleId,
      notes: prefill.notes ?? prev.notes,
    }));
    setErrors({});
    setSubmittedUrl(null);
  }, [prefill, prefillSeq]);

  const selectedVehicle = useMemo(
    () => availableVehicles.find((v) => v.id === values.vehicleId) ?? defaultVehicle,
    [availableVehicles, defaultVehicle, values.vehicleId]
  );

  const previewMessage = useMemo(
    () =>
      buildWhatsAppBookingMessage({
        ...values,
        vehicleName: selectedVehicle.name,
      }),
    [values, selectedVehicle.name]
  );

  const validate = (formValues: BookingFormValues): BookingErrors => {
    const nextErrors: BookingErrors = {};
    const nameTrim = formValues.customerName.trim();
    const pickupTrim = formValues.pickup.trim();
    const destTrim = formValues.destination.trim();
    const passengersNum = Number(formValues.passengers);

    if (!nameTrim || nameTrim.length < 2) {
      nextErrors.customerName = 'Please enter your full name (at least 2 characters).';
    }
    if (!pickupTrim || pickupTrim.length < 2) {
      nextErrors.pickup = 'Please enter your pickup location in or near Deoghar.';
    }
    if (!destTrim || destTrim.length < 2) {
      nextErrors.destination = 'Please enter your destination.';
    }
    if (!formValues.travelDate) {
      nextErrors.travelDate = 'Please select your travel date.';
    } else if (formValues.travelDate < todayISO) {
      nextErrors.travelDate = 'Travel date cannot be in the past.';
    }

    if (
      !formValues.passengers.trim() ||
      Number.isNaN(passengersNum) ||
      !Number.isInteger(passengersNum) ||
      passengersNum < 1
    ) {
      nextErrors.passengers = 'Please enter at least 1 passenger.';
    } else if (passengersNum > selectedVehicle.seatingCapacity) {
      nextErrors.passengers = `Our ${selectedVehicle.shortName} seats up to ${selectedVehicle.seatingCapacity} passengers. For larger groups, please message us directly on WhatsApp to discuss options.`;
    }

    return nextErrors;
  };

  const updateField = <K extends keyof BookingFormValues>(
    field: K,
    value: BookingFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submittedUrl) {
      setSubmittedUrl(null);
    }
  };

  const focusFirstError = (validationErrors: BookingErrors) => {
    if (validationErrors.customerName) nameRef.current?.focus();
    else if (validationErrors.pickup) pickupRef.current?.focus();
    else if (validationErrors.destination) destinationRef.current?.focus();
    else if (validationErrors.travelDate) dateRef.current?.focus();
    else if (validationErrors.passengers) passengersRef.current?.focus();
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      focusFirstError(validationErrors);
      return;
    }

    const message = buildWhatsAppBookingMessage({
      ...values,
      vehicleName: selectedVehicle.name,
    });
    const url = buildWhatsAppUrl(message);
    setSubmittedUrl(url);
    setCopied(false);

    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(previewMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="how-it-works"
      className="border-y border-gold-200/60 bg-ivory py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left column: How Booking Works */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
              How Booking Works
            </p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight text-forest-950 sm:text-4xl">
              Simple, direct WhatsApp booking in four steps
            </h2>
            <div className="gold-rule-left mt-5 w-24" aria-hidden="true" />
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              There are no accounts, no surprise checkout fees, and no online payment gateways on this website. Just share your plan and confirm directly with us.
            </p>

            <ol className="mt-8 space-y-5">
              {STEPS.map((item, idx) => (
                <li key={item.step} className="relative flex gap-4">
                  {idx < STEPS.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute left-5 top-11 bottom-[-1.25rem] w-px bg-gold-300/80"
                    />
                  )}
                  <span className="relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold-400 bg-white font-display text-sm font-bold text-forest-900 shadow-sm">
                    {item.step}
                  </span>
                  <div className="pb-1">
                    <h3 className="text-lg font-semibold text-forest-950">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            {/* Honest fare policy box */}
            <div className="mt-8 rounded-2xl border border-gold-300/80 bg-white p-5">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-forest-900" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-forest-950">
                    Transparent Fare Policy
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                    {BUSINESS.farePolicy}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Interactive WhatsApp Booking Form */}
          <div id="booking" className="lg:col-span-7 scroll-mt-24">
            <div className="overflow-hidden rounded-3xl border border-gold-200/90 bg-white shadow-[0_26px_60px_-28px_rgba(15,61,46,0.2)]">
              <div className="border-b border-gold-200/60 bg-forest-900 px-6 py-5 text-white sm:px-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-300">
                      Instant WhatsApp Inquiry
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-white">
                      Book Your Ride / Request Fare Quote
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-forest-800 px-3 py-1 text-xs font-medium text-gold-200 ring-1 ring-gold-300/30">
                    <WhatsAppIcon className="h-3.5 w-3.5" />
                    {BUSINESS.whatsappDisplay}
                  </span>
                </div>
              </div>

              <form
                ref={formRef}
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5 p-6 sm:p-8"
              >
                {/* Trip type toggle */}
                <fieldset>
                  <legend className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-600">
                    Trip Type <span className="text-red-600">*</span>
                  </legend>
                  <div className="mt-2 grid grid-cols-2 gap-3">
                    {(
                      [
                        { id: 'one-way', label: 'One-Way Trip', sub: 'Direct drop' },
                        { id: 'round-trip', label: 'Round-Trip', sub: 'Go & return with wait' },
                      ] as { id: TripType; label: string; sub: string }[]
                    ).map((option) => {
                      const active = values.tripType === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => updateField('tripType', option.id)}
                          className={`rounded-2xl border px-4 py-3 text-left transition ${
                            active
                              ? 'border-forest-900 bg-forest-50 ring-1 ring-forest-900'
                              : 'border-slate-200 bg-white hover:border-gold-400'
                          }`}
                        >
                          <span className="flex items-center justify-between text-sm font-semibold text-forest-950">
                            <span>{option.label}</span>
                            <span
                              aria-hidden="true"
                              className={`h-4 w-4 rounded-full border-2 flex items-center justify-center ${
                                active ? 'border-forest-900 bg-forest-900' : 'border-slate-300'
                              }`}
                            >
                              {active && <span className="h-1.5 w-1.5 rounded-full bg-gold-300" />}
                            </span>
                          </span>
                          <span className="mt-0.5 block text-xs text-slate-500">{option.sub}</span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Customer Name & Passengers */}
                <div className="grid gap-5 sm:grid-cols-12">
                  <div className="sm:col-span-8">
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-slate-600"
                    >
                      Your Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      ref={nameRef}
                      id="booking-name"
                      name="customerName"
                      type="text"
                      autoComplete="name"
                      required
                      value={values.customerName}
                      onChange={(e) => updateField('customerName', e.target.value)}
                      placeholder="e.g., Rajesh Kumar"
                      aria-invalid={Boolean(errors.customerName)}
                      aria-describedby={errors.customerName ? 'error-name' : undefined}
                      className={`mt-2 w-full rounded-xl border bg-white px-4 py-3 text-sm text-forest-950 placeholder:text-slate-400 transition focus:border-forest-900 focus:outline-none focus:ring-2 focus:ring-gold-400/40 ${
                        errors.customerName ? 'border-red-500' : 'border-slate-200'
                      }`}
                    />
                    {errors.customerName && (
                      <p
                        id="error-name"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {errors.customerName}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-4">
                    <label
                      htmlFor="booking-passengers"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-slate-600"
                    >
                      Passengers <span className="text-red-600">*</span>
                    </label>
                    <input
                      ref={passengersRef}
                      id="booking-passengers"
                      name="passengers"
                      type="number"
                      min={1}
                      max={selectedVehicle.seatingCapacity}
                      step={1}
                      required
                      value={values.passengers}
                      onChange={(e) => updateField('passengers', e.target.value)}
                      aria-invalid={Boolean(errors.passengers)}
                      aria-describedby={
                        errors.passengers ? 'error-passengers' : 'hint-passengers'
                      }
                      className={`mt-2 w-full rounded-xl border bg-white px-4 py-3 text-sm text-forest-950 transition focus:border-forest-900 focus:outline-none focus:ring-2 focus:ring-gold-400/40 ${
                        errors.passengers ? 'border-red-500' : 'border-slate-200'
                      }`}
                    />
                    {errors.passengers ? (
                      <p
                        id="error-passengers"
                        role="alert"
                        className="mt-1.5 flex items-start gap-1 text-xs font-medium text-red-600"
                      >
                        <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {errors.passengers}
                      </p>
                    ) : (
                      <p id="hint-passengers" className="mt-1.5 text-[11px] text-slate-500">
                        Max {selectedVehicle.seatingCapacity} seats
                      </p>
                    )}
                  </div>
                </div>

                {/* Pickup Location */}
                <div>
                  <label
                    htmlFor="booking-pickup"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-slate-600"
                  >
                    Pickup Location <span className="text-red-600">*</span>
                  </label>
                  <input
                    ref={pickupRef}
                    id="booking-pickup"
                    name="pickup"
                    type="text"
                    required
                    value={values.pickup}
                    onChange={(e) => updateField('pickup', e.target.value)}
                    placeholder="Hotel name, station, airport, or area in Deoghar"
                    aria-invalid={Boolean(errors.pickup)}
                    aria-describedby={errors.pickup ? 'error-pickup' : undefined}
                    className={`mt-2 w-full rounded-xl border bg-white px-4 py-3 text-sm text-forest-950 placeholder:text-slate-400 transition focus:border-forest-900 focus:outline-none focus:ring-2 focus:ring-gold-400/40 ${
                      errors.pickup ? 'border-red-500' : 'border-slate-200'
                    }`}
                  />
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {QUICK_PICKUP_OPTIONS.map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => updateField('pickup', chip)}
                        className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                          values.pickup === chip
                            ? 'bg-forest-900 text-white'
                            : 'bg-ivory text-slate-600 ring-1 ring-slate-200 hover:ring-gold-400'
                        }`}
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                  {errors.pickup && (
                    <p
                      id="error-pickup"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {errors.pickup}
                    </p>
                  )}
                </div>

                {/* Destination */}
                <div>
                  <label
                    htmlFor="booking-destination"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-slate-600"
                  >
                    Destination <span className="text-red-600">*</span>
                  </label>
                  <input
                    ref={destinationRef}
                    id="booking-destination"
                    name="destination"
                    type="text"
                    required
                    value={values.destination}
                    onChange={(e) => updateField('destination', e.target.value)}
                    placeholder="e.g., Basukinath Temple or custom route"
                    aria-invalid={Boolean(errors.destination)}
                    aria-describedby={errors.destination ? 'error-destination' : undefined}
                    className={`mt-2 w-full rounded-xl border bg-white px-4 py-3 text-sm text-forest-950 placeholder:text-slate-400 transition focus:border-forest-900 focus:outline-none focus:ring-2 focus:ring-gold-400/40 ${
                      errors.destination ? 'border-red-500' : 'border-slate-200'
                    }`}
                  />
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {QUICK_DESTINATION_OPTIONS.map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => updateField('destination', chip)}
                        className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                          values.destination === chip
                            ? 'bg-forest-900 text-white'
                            : 'bg-ivory text-slate-600 ring-1 ring-slate-200 hover:ring-gold-400'
                        }`}
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                  {errors.destination && (
                    <p
                      id="error-destination"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {errors.destination}
                    </p>
                  )}
                </div>

                {/* Travel Date & Vehicle */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-slate-600"
                    >
                      Travel Date <span className="text-red-600">*</span>
                    </label>
                    <input
                      ref={dateRef}
                      id="booking-date"
                      name="travelDate"
                      type="date"
                      min={todayISO}
                      required
                      value={values.travelDate}
                      onChange={(e) => updateField('travelDate', e.target.value)}
                      aria-invalid={Boolean(errors.travelDate)}
                      aria-describedby={errors.travelDate ? 'error-date' : undefined}
                      className={`mt-2 w-full rounded-xl border bg-white px-4 py-3 text-sm text-forest-950 transition focus:border-forest-900 focus:outline-none focus:ring-2 focus:ring-gold-400/40 ${
                        errors.travelDate ? 'border-red-500' : 'border-slate-200'
                      }`}
                    />
                    {errors.travelDate && (
                      <p
                        id="error-date"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {errors.travelDate}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-vehicle"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-slate-600"
                    >
                      Vehicle
                    </label>
                    {availableVehicles.length > 1 ? (
                      <select
                        id="booking-vehicle"
                        name="vehicleId"
                        value={values.vehicleId}
                        onChange={(e) => updateField('vehicleId', e.target.value)}
                        className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-forest-950 focus:border-forest-900 focus:outline-none focus:ring-2 focus:ring-gold-400/40"
                      >
                        {availableVehicles.map((v) => (
                          <option key={v.id} value={v.id}>
                            {v.name} ({v.seatingCapacity}-Seater {v.fuel})
                          </option>
                        ))}
                      </select>
                    ) : (
                      <div
                        id="booking-vehicle"
                        className="mt-2 flex items-center justify-between rounded-xl border border-gold-200/80 bg-ivory px-4 py-3 text-sm font-medium text-forest-950"
                      >
                        <span className="truncate">{selectedVehicle.name}</span>
                        <span className="ml-2 shrink-0 rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-gold-700 ring-1 ring-gold-200">
                          {selectedVehicle.seatingCapacity}-Seater {selectedVehicle.fuel}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Optional Notes */}
                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-slate-600"
                  >
                    Additional Notes <span className="font-normal text-slate-400">(Optional)</span>
                  </label>
                  <input
                    id="booking-notes"
                    name="notes"
                    type="text"
                    value={values.notes}
                    onChange={(e) => updateField('notes', e.target.value)}
                    placeholder="Pickup time, luggage count, train/flight number, or senior citizen note"
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-forest-950 placeholder:text-slate-400 transition focus:border-forest-900 focus:outline-none focus:ring-2 focus:ring-gold-400/40"
                  />
                </div>

                {/* CNG luggage advisory for higher passenger counts */}
                {selectedVehicle.fuel === 'CNG' && Number(values.passengers) >= 6 && Number(values.passengers) <= selectedVehicle.seatingCapacity && (
                  <div className="flex items-start gap-2.5 rounded-xl border border-gold-300/70 bg-gold-50/75 px-4 py-3 text-xs text-slate-700">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-700" aria-hidden="true" />
                    <p>
                      With {values.passengers} passengers in this CNG vehicle, boot space for large hard suitcases may be limited. Please mention your luggage count in the notes above.
                    </p>
                  </div>
                )}

                {/* Message Preview Toggle */}
                <div className="border-t border-slate-100 pt-2">
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setShowPreview((p) => !p)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest-900 transition hover:text-forest-700"
                    >
                      {showPreview ? (
                        <EyeOff className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
                      ) : (
                        <Eye className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
                      )}
                      {showPreview ? 'Hide WhatsApp message preview' : 'Preview WhatsApp message'}
                    </button>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 transition hover:text-forest-900"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copy text
                        </>
                      )}
                    </button>
                  </div>

                  {showPreview && (
                    <pre className="mt-3 whitespace-pre-wrap rounded-xl border border-forest-900/10 bg-forest-50/70 p-4 font-sans text-xs leading-relaxed text-forest-950">
                      {previewMessage}
                    </pre>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-forest-900 px-7 py-4 text-[15px] font-semibold text-white shadow-[0_14px_30px_-14px_rgba(15,61,46,0.55)] transition hover:bg-forest-800"
                >
                  <WhatsAppIcon className="h-5 w-5 text-gold-300" />
                  Send Booking Request on WhatsApp
                </button>

                <p className="text-center text-xs text-slate-500">
                  Opens <span className="font-medium text-slate-700">wa.me/916299262414</span> with your pre-filled details. No payment is taken here.
                </p>

                {/* Confirmation banner with fallback link */}
                {submittedUrl && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="rounded-2xl border border-emerald-200 bg-emerald-50/90 p-4 text-sm text-forest-950"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                        aria-hidden="true"
                      />
                      <div className="flex-1">
                        <p className="font-semibold">
                          Your WhatsApp booking message is ready!
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-700">
                          If WhatsApp did not open automatically (for example due to a popup blocker), click the button below or copy the message.
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <a
                            href={submittedUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-forest-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-forest-800"
                          >
                            Open WhatsApp Again
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                          <button
                            type="button"
                            onClick={handleCopyMessage}
                            className="inline-flex items-center gap-1.5 rounded-full border border-forest-900/25 bg-white px-4 py-2 text-xs font-semibold text-forest-900 transition hover:bg-forest-50"
                          >
                            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                            {copied ? 'Message Copied' : 'Copy Message'}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
