import type { FavoriteAddress, Taxi } from '@/types';

// TESTNI PODATKI — dokler aplikacija nima strežnika, se taksiji berejo od tukaj.
// Imena podjetij in voznikov so izmišljena.

export const TEST_TAXIS: Taxi[] = [
  {
    id: 't1',
    company: 'Rumeni Express',
    driver: 'Marko K.',
    car: 'Škoda Octavia',
    seats: 4,
    rating: 4.8,
    distanceKm: 0.6,
    etaMin: 3,
    startPrice: 2.5,
    pricePerKm: 1.2,
    available: true,
  },
  {
    id: 't2',
    company: 'Šaleški prevozi',
    driver: 'Ana P.',
    car: 'Toyota Corolla Hybrid',
    seats: 4,
    rating: 4.9,
    distanceKm: 1.4,
    etaMin: 5,
    startPrice: 3,
    pricePerKm: 1.1,
    available: true,
  },
  {
    id: 't3',
    company: 'Taxi Jezero',
    driver: 'Gregor M.',
    car: 'VW Touran',
    seats: 6,
    rating: 4.5,
    distanceKm: 2.1,
    etaMin: 7,
    startPrice: 3.5,
    pricePerKm: 1.3,
    available: true,
  },
  {
    id: 't4',
    company: 'EkoTaxi',
    driver: 'Nina R.',
    car: 'Tesla Model 3',
    seats: 4,
    rating: 4.7,
    distanceKm: 3.0,
    etaMin: 9,
    startPrice: 3,
    pricePerKm: 1.4,
    available: false,
  },
  {
    id: 't5',
    company: 'Nočni taksi',
    driver: 'Rok B.',
    car: 'Mercedes Vito',
    seats: 8,
    rating: 4.3,
    distanceKm: 4.2,
    etaMin: 12,
    startPrice: 4,
    pricePerKm: 1.5,
    available: true,
  },
];

// Privzeti priljubljeni naslovi ob prvem zagonu (uporabnik jih lahko izbriše).
export const DEFAULT_FAVORITES: FavoriteAddress[] = [
  { id: 'f-doma', label: 'Doma', address: 'Kidričeva cesta 1, Velenje' },
  { id: 'f-sola', label: 'Šola', address: 'Trg mladosti 3, Velenje' },
];
