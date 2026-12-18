// Skupni podatkovni tipi aplikacije TaxiBlizu.

export type Taxi = {
  id: string;
  company: string;
  driver: string;
  car: string;
  seats: number;
  rating: number; // 1–5
  distanceKm: number; // oddaljenost od uporabnika
  etaMin: number; // čas prihoda v minutah
  startPrice: number; // startnina v EUR
  pricePerKm: number; // cena na km v EUR
  available: boolean;
};

export type RideStatus = 'naroceno' | 'zakljuceno' | 'preklicano';

export type Ride = {
  id: string;
  taxiId: string;
  pickup: string;
  destination: string;
  distanceKm: number;
  price: number;
  note: string;
  status: RideStatus;
  createdAt: string; // ISO datum
};

export type FavoriteAddress = {
  id: string;
  label: string; // npr. "Doma"
  address: string;
};
