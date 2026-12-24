import type { Review } from '../types';

/**
 * Genuine Customer Reviews Only
 * -----------------------------
 * We strictly do NOT publish fabricated testimonials or invented star ratings.
 * Add only verified, genuine feedback received from real passengers via WhatsApp or Google.
 *
 * Example entry shape (uncomment & replace ONLY with a real guest review):
 * {
 *   id: 'unique-id',
 *   reviewerName: 'Actual Guest Name',
 *   city: 'Guest City',
 *   route: 'Deoghar to Basukinath',
 *   travelDate: 'Month Year',
 *   comment: 'Verbatim feedback shared with permission.',
 *   verifiedSource: 'WhatsApp',
 * }
 */
export const GENUINE_REVIEWS: Review[] = [];
