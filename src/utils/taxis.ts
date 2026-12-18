import { TEST_TAXIS } from '@/data/taxis';
import type { Taxi } from '@/types';

export function findTaxi(id: string | undefined): Taxi | undefined {
  return TEST_TAXIS.find((t) => t.id === id);
}

// Prosti taksiji najprej, nato po oddaljenosti.
export function sortTaxisByDistance(taxis: Taxi[]): Taxi[] {
  return [...taxis].sort((a, b) => Number(b.available) - Number(a.available) || a.distanceKm - b.distanceKm);
}
