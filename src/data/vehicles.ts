import type { Vehicle } from '../types';

/**
 * Scalable Fleet Catalogue
 * ------------------------
 * Currently operating 1 carefully maintained vehicle: 2026 Maruti Suzuki Ertiga CNG.
 *
 * To expand the fleet in the future:
 * 1. Add a new Vehicle object to the VEHICLES array below.
 * 2. The Vehicles section automatically transitions from the flagship spotlight layout
 *    into a responsive multi-vehicle grid with category filtering.
 * 3. The Booking Form automatically surfaces a vehicle selector dropdown when >1
 *    available vehicle exists.
 */
export const VEHICLES: Vehicle[] = [
  {
    id: 'ertiga-2026-cng',
    slug: 'maruti-suzuki-ertiga-2026-cng',
    name: 'Maruti Suzuki Ertiga 2026',
    shortName: '2026 Ertiga CNG',
    year: 2026,
    category: 'MPV',
    fuel: 'CNG',
    seatingCapacity: 7,
    seatingLayout: '7 Seater (2 + 3 + 2)',
    hasAC: true,
    acDetails: 'Full AC with roof-mounted rear vents',
    transmission: '5-Speed Manual',
    status: 'available',
    featured: true,
    tagline: 'Clean, calm, family-first comfort for Deoghar & Basukinath pilgrimage travel.',
    description:
      'Our flagship 2026 Maruti Suzuki Ertiga S-CNG is kept spotless and well-maintained for peaceful family darshan, senior-citizen comfort, and smooth highway rides between Deoghar, Basukinath, and nearby sacred sites.',
    luggageNote:
      'Because the CNG cylinder is positioned in the boot area, cargo room is best suited for compact soft bags when all 7 seats are occupied. Let us know your luggage count on WhatsApp so we can guide you honestly.',
    highlights: [
      'Clean 3-row family cabin ideal for pilgrims & elders',
      'Roof-mounted rear AC vents for 2nd and 3rd row comfort',
      'Eco-friendly CNG fuel for smooth, quiet highway journeys',
      '185 mm ground clearance suited for local & regional roads',
      'Personally maintained single-vehicle accountability',
    ],
    specs: [
      { label: 'Model Year', value: '2026' },
      { label: 'Fuel Type', value: 'CNG' },
      { label: 'Seating', value: '7 Seater (2+3+2)' },
      { label: 'Air Conditioning', value: 'Yes (Rear Roof Vents)' },
      { label: 'Transmission', value: '5-Speed Manual' },
      { label: 'Ground Clearance', value: '185 mm' },
    ],
    images: [
      {
        src: '/images/ertiga-exterior.jpg',
        alt: 'Pearl white 2026 Maruti Suzuki Ertiga CNG 7-seater taxi exterior view in Deoghar',
        label: 'Exterior View',
      },
      {
        src: '/images/ertiga-interior.jpg',
        alt: 'Clean spacious 7-seater interior cabin of Maruti Suzuki Ertiga with roof-mounted rear AC vents',
        label: 'Interior Cabin',
      },
    ],
  },
  {
    id: 'innova-crysta-diesel',
    slug: 'toyota-innova-crysta-diesel',
    name: 'Toyota Innova Crysta Diesel',
    shortName: 'Innova Crysta Diesel',
    category: 'MPV',
    fuel: 'Diesel',
    seatingCapacity: 7,
    seatingLayout: '7 Seater (variant confirmation required)',
    hasAC: true,
    acDetails: 'Air conditioning',
    transmission: 'Manual (confirm exact variant)',
    status: 'available',
    tagline: 'Spacious premium MPV comfort for family and pilgrimage journeys.',
    description: 'White Toyota Innova Crysta Diesel available for Deoghar, Basukinath and outstation bookings. Confirm the exact variant and seating configuration with us before booking.',
    luggageNote: 'Luggage capacity depends on the selected seating configuration. Please share passenger and bag count on WhatsApp.',
    highlights: ['White exterior', 'Diesel-powered premium MPV', '7-seat booking configuration shown; confirm exact variant', 'Suitable for family and longer-distance journeys'],
    specs: [
      { label: 'Fuel Type', value: 'Diesel' },
      { label: 'Seating', value: '7 (confirm variant)' },
      { label: 'Colour', value: 'White' },
      { label: 'Air Conditioning', value: 'Yes' },
      { label: 'Transmission', value: 'Confirm variant' },
    ],
    images: [{ src: '/images/innova-crysta-white.jpg', alt: 'White Toyota Innova Crysta Diesel exterior', label: 'Exterior View' }],
  },
  {
    id: 'dzire-cng',
    slug: 'maruti-suzuki-dzire-cng',
    name: 'Maruti Suzuki Dzire CNG',
    shortName: 'Dzire CNG',
    category: 'Sedan',
    fuel: 'CNG',
    seatingCapacity: 5,
    seatingLayout: '5 Seater',
    hasAC: true,
    acDetails: 'Air conditioning',
    transmission: 'Manual (confirm exact variant)',
    status: 'available',
    tagline: 'A practical and economical white sedan for everyday trips.',
    description: 'White Maruti Suzuki Dzire CNG available for local, pilgrimage and outstation bookings. Please confirm the exact variant and luggage requirements on WhatsApp.',
    luggageNote: 'Boot space can vary with the CNG cylinder installation. Please share your luggage count before confirming.',
    highlights: ['White exterior', 'CNG fuel', '5-seat booking configuration', 'Practical option for small families and local travel'],
    specs: [
      { label: 'Fuel Type', value: 'CNG' },
      { label: 'Seating', value: '5 Seater' },
      { label: 'Colour', value: 'White' },
      { label: 'Air Conditioning', value: 'Yes' },
      { label: 'Transmission', value: 'Confirm variant' },
    ],
    images: [{ src: '/images/dzire-cng-white.jpg', alt: 'White Maruti Suzuki Dzire CNG sedan exterior', label: 'Exterior View' }],
  },
  {
    id: 'tata-zest-petrol',
    slug: 'tata-zest-petrol',
    name: 'Tata Zest Petrol',
    shortName: 'Tata Zest Petrol',
    category: 'Sedan',
    fuel: 'Petrol',
    seatingCapacity: 5,
    seatingLayout: '5 Seater',
    hasAC: true,
    acDetails: 'Air conditioning',
    transmission: 'Manual (confirm exact variant)',
    status: 'available',
    tagline: 'A comfortable white sedan for city rides and pilgrimage trips.',
    description: 'White Tata Zest Petrol available for Deoghar local travel, temple visits and outstation bookings. Confirm the exact variant and trip details on WhatsApp.',
    luggageNote: 'Please share your passenger count and luggage details so we can confirm a comfortable fit.',
    highlights: ['White exterior', 'Petrol fuel', '5-seat booking configuration', 'Suitable for local and regional travel'],
    specs: [
      { label: 'Fuel Type', value: 'Petrol' },
      { label: 'Seating', value: '5 Seater' },
      { label: 'Colour', value: 'White' },
      { label: 'Air Conditioning', value: 'Yes' },
      { label: 'Transmission', value: 'Confirm variant' },
    ],
    images: [{ src: '/images/tata-zest-white.jpg', alt: 'White Tata Zest Petrol sedan exterior', label: 'Exterior View' }],
  },
];

export function getAvailableVehicles(): Vehicle[] {
  return VEHICLES.filter((v) => v.status === 'available');
}

export function getDefaultVehicle(): Vehicle {
  return VEHICLES.find((v) => v.featured && v.status === 'available') ?? VEHICLES[0];
}
