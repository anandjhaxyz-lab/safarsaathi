import { BUSINESS } from '../config/business';
import type { BookingFormValues, TripType } from '../types';

export function getLocalTodayISO(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatDisplayDate(isoDate: string): string {
  if (!isoDate) return '';
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) return isoDate;
  const [year, month, day] = parts;
  const dateObj = new Date(year, month - 1, day);
  return dateObj.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function formatTripTypeLabel(tripType: TripType): string {
  return tripType === 'round-trip' ? 'Round-Trip' : 'One-Way';
}

export function buildWhatsAppUrl(message: string): string {
  return `${BUSINESS.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export interface BookingMessageInput extends BookingFormValues {
  vehicleName?: string;
}

export function buildWhatsAppBookingMessage(input: BookingMessageInput): string {
  const name = input.customerName.trim();
  const pickup = input.pickup.trim();
  const destination = input.destination.trim();
  const formattedDate = input.travelDate ? formatDisplayDate(input.travelDate) : '';
  const passengers = input.passengers.trim();
  const tripLabel = formatTripTypeLabel(input.tripType);
  const notes = input.notes.trim();

  const lines = [
    `Namaste ${BUSINESS.name},`,
    `I would like to request a taxi booking and fare quotation.`,
    ``,
    `• Name: ${name || '[Please add name]'}`,
    `• Pickup: ${pickup || '[Please add pickup location]'}`,
    `• Destination: ${destination || '[Please add destination]'}`,
    `• Travel Date: ${formattedDate || '[Please add travel date]'}`,
    `• Passengers: ${passengers || '[Please add count]'}`,
    `• Trip Type: ${tripLabel}`,
  ];

  if (input.vehicleName) {
    lines.push(`• Preferred Vehicle: ${input.vehicleName}`);
  }

  if (notes) {
    lines.push(`• Notes: ${notes}`);
  }

  lines.push(``, `Please share availability and fare details. Thank you!`);

  return lines.join('\n');
}

export function buildQuickWhatsAppUrl(options?: {
  pickup?: string;
  destination?: string;
  tripType?: TripType;
  vehicleName?: string;
  contextLine?: string;
}): string {
  const tripLabel = options?.tripType ? formatTripTypeLabel(options.tripType) : 'One-Way / Round-Trip';
  const lines = [
    `Namaste ${BUSINESS.name},`,
    options?.contextLine || `I would like to inquire about a taxi booking and fare quotation.`,
    ``,
    `• Name: `,
    `• Pickup: ${options?.pickup || 'Deoghar'}`,
    `• Destination: ${options?.destination || ''}`,
    `• Travel Date: `,
    `• Passengers: `,
    `• Trip Type: ${tripLabel}`,
  ];

  if (options?.vehicleName) {
    lines.push(`• Preferred Vehicle: ${options.vehicleName}`);
  }

  lines.push(``, `Please share availability and fare details. Thank you!`);

  return buildWhatsAppUrl(lines.join('\n'));
}

export function buildReviewShareUrl(): string {
  const message = [
    `Namaste ${BUSINESS.name},`,
    `I recently travelled with you and would like to share my genuine review:`,
    ``,
    `• Name: `,
    `• Route Taken: `,
    `• My Feedback: `,
  ].join('\n');
  return buildWhatsAppUrl(message);
}
