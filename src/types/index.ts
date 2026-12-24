export type TripType = 'one-way' | 'round-trip';

export type VehicleCategory = 'MPV' | 'Sedan' | 'SUV' | 'Hatchback' | 'Traveller';

export interface VehicleSpec {
  label: string;
  value: string;
}

export interface VehicleImage {
  src: string;
  alt: string;
  label: string;
}

export interface Vehicle {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  year?: number;
  category: VehicleCategory;
  fuel: string;
  seatingCapacity: number;
  seatingLayout: string;
  hasAC: boolean;
  acDetails: string;
  transmission: string;
  status: 'available' | 'coming-soon';
  featured?: boolean;
  tagline: string;
  description: string;
  luggageNote: string;
  highlights: string[];
  specs: VehicleSpec[];
  images: VehicleImage[];
}

export type DestinationCategory = 'in-town' | 'nearby' | 'outstation' | 'transit';

export interface Destination {
  id: string;
  name: string;
  subtitle: string;
  category: DestinationCategory;
  distanceFromDeoghar: string;
  approxDuration: string;
  description: string;
  significance: string;
  image: string;
  imageAlt: string;
  defaultTripType: TripType;
  recommendedPickup?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  highlights: string[];
  icon: 'route' | 'temple' | 'plane' | 'users' | 'compass';
  preset: {
    pickup: string;
    destination: string;
    tripType: TripType;
  };
}

export interface Review {
  id: string;
  reviewerName: string;
  city?: string;
  route?: string;
  travelDate?: string;
  comment: string;
  verifiedSource: 'WhatsApp' | 'Google';
}

export interface BookingPrefill {
  pickup?: string;
  destination?: string;
  tripType?: TripType;
  vehicleId?: string;
  notes?: string;
}

export interface BookingFormValues {
  customerName: string;
  pickup: string;
  destination: string;
  travelDate: string;
  passengers: string;
  tripType: TripType;
  vehicleId: string;
  notes: string;
}

export type BookingErrors = Partial<Record<keyof BookingFormValues, string>>;
