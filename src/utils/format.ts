import type { RideStatus } from '@/types';

export function formatPrice(eur: number): string {
  return `${eur.toFixed(2).replace('.', ',')} €`;
}

export function formatDistance(km: number): string {
  return km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(1).replace('.', ',')} km`;
}

export function formatDateTime(iso: string): string {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(d.getDate())}. ${pad(d.getMonth() + 1)}. ${d.getFullYear()} ob ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export const STATUS_LABELS: Record<RideStatus, string> = {
  naroceno: 'Naročeno',
  zakljuceno: 'Zaključeno',
  preklicano: 'Preklicano',
};

export function createId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

// Ocena cene vožnje: startnina + razdalja × cena na km.
export function estimatePrice(startPrice: number, pricePerKm: number, distanceKm: number): number {
  return Math.round((startPrice + pricePerKm * distanceKm) * 100) / 100;
}
