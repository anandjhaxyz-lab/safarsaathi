import type { ServiceItem } from '../types';

export const SERVICES: ServiceItem[] = [
  {
    id: 'deoghar-basukinath',
    title: 'Deoghar to Basukinath Taxi',
    summary:
      'Our primary pilgrimage route (~42–45 km via Dumka Road). Available as a direct one-way drop or a comfortable round-trip with waiting time for unhurried darshan.',
    highlights: ['One-way & round-trip options', 'Unhurried temple waiting available', 'AC 7-seater comfort'],
    icon: 'route',
    preset: {
      pickup: 'Deoghar Town',
      destination: 'Basukinath Temple',
      tripType: 'round-trip',
    },
  },
  {
    id: 'local-darshan',
    title: 'Deoghar Pilgrimage Darshan',
    summary:
      'Explore Baba Baidyanath Dham approach points, Naulakha Mandir, Satsang Ashram, Tapovan Caves, Trikut Hill, and Nandan Pahar smoothly in one private vehicle.',
    highlights: ['Flexible family itinerary', 'Senior-citizen friendly pace', 'Local route familiarity'],
    icon: 'temple',
    preset: {
      pickup: 'Deoghar Town',
      destination: 'Deoghar Local Darshan (Naulakha, Tapovan, Trikut)',
      tripType: 'round-trip',
    },
  },
  {
    id: 'airport-railway',
    title: 'Airport & Railway Transfers',
    summary:
      'Reliable doorstep pickups and drop-offs for Deoghar Airport (DGH) and Jasidih Junction — taking your family straight to your hotel or straight onto the Basukinath road.',
    highlights: ['Jasidih Junction & DGH Airport', 'Direct hotel or temple drop', '7-seater Ertiga for families'],
    icon: 'plane',
    preset: {
      pickup: 'Jasidih Junction',
      destination: 'Deoghar Town',
      tripType: 'one-way',
    },
  },
  {
    id: 'family-charter',
    title: 'Family & Group Charter',
    summary:
      'Private full-day or multi-stop bookings for families travelling with elders and children. Clean cabin, roof-mounted rear AC vents, and direct personal communication.',
    highlights: ['Private dedicated Ertiga CNG', 'Front & rear roof AC vents', 'Direct WhatsApp coordination'],
    icon: 'users',
    preset: {
      pickup: 'Deoghar Town',
      destination: 'Full-Day Family Pilgrimage Tour',
      tripType: 'round-trip',
    },
  },
  {
    id: 'outstation-pilgrimage',
    title: 'Nearby Outstation Yatras',
    summary:
      'Planning an extended pilgrimage to Tarapith or nearby destinations across Jharkhand and neighbouring states? Share your route on WhatsApp for a custom quotation.',
    highlights: ['Custom multi-city itineraries', 'Direct one-to-one fare quote', 'Smooth CNG highway drive'],
    icon: 'compass',
    preset: {
      pickup: 'Deoghar Town',
      destination: 'Tarapith Temple',
      tripType: 'round-trip',
    },
  },
];
