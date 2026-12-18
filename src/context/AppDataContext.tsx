import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

import { DEFAULT_FAVORITES } from '@/data/taxis';
import { loadList, saveList, STORAGE_KEYS } from '@/storage/storage';
import type { FavoriteAddress, Ride, RideStatus } from '@/types';
import { createId } from '@/utils/format';

// Skupno stanje aplikacije (vožnje in priljubljeni naslovi).
// Vsaka sprememba se takoj shrani v AsyncStorage, zato podatki ostanejo po ponovnem zagonu.

type NewRide = Omit<Ride, 'id' | 'status' | 'createdAt'>;

type AppData = {
  isLoaded: boolean;
  rides: Ride[];
  favorites: FavoriteAddress[];
  addRide: (ride: NewRide) => Promise<Ride | null>;
  setRideStatus: (id: string, status: RideStatus) => Promise<boolean>;
  deleteRide: (id: string) => Promise<boolean>;
  clearRides: () => Promise<boolean>;
  addFavorite: (label: string, address: string) => Promise<boolean>;
  deleteFavorite: (id: string) => Promise<boolean>;
};

const AppDataContext = createContext<AppData | null>(null);

export function AppDataProvider({ children }: { children: ReactNode }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [rides, setRides] = useState<Ride[]>([]);
  const [favorites, setFavorites] = useState<FavoriteAddress[]>([]);

  useEffect(() => {
    Promise.all([
      loadList<Ride>(STORAGE_KEYS.rides, []),
      loadList<FavoriteAddress>(STORAGE_KEYS.favorites, DEFAULT_FAVORITES),
    ]).then(([storedRides, storedFavorites]) => {
      setRides(storedRides);
      setFavorites(storedFavorites);
      setIsLoaded(true);
    });
  }, []);

  // Posodobi stanje samo, če je shranjevanje uspelo — tako zaslon in pomnilnik ostaneta usklajena.
  const persistRides = useCallback(async (next: Ride[]) => {
    const ok = await saveList(STORAGE_KEYS.rides, next);
    if (ok) setRides(next);
    return ok;
  }, []);

  const persistFavorites = useCallback(async (next: FavoriteAddress[]) => {
    const ok = await saveList(STORAGE_KEYS.favorites, next);
    if (ok) setFavorites(next);
    return ok;
  }, []);

  const value = useMemo<AppData>(
    () => ({
      isLoaded,
      rides,
      favorites,
      addRide: async (data) => {
        const ride: Ride = { ...data, id: createId('r'), status: 'naroceno', createdAt: new Date().toISOString() };
        return (await persistRides([ride, ...rides])) ? ride : null;
      },
      setRideStatus: (id, status) => persistRides(rides.map((r) => (r.id === id ? { ...r, status } : r))),
      deleteRide: (id) => persistRides(rides.filter((r) => r.id !== id)),
      clearRides: () => persistRides([]),
      addFavorite: (label, address) =>
        persistFavorites([...favorites, { id: createId('f'), label: label.trim(), address: address.trim() }]),
      deleteFavorite: (id) => persistFavorites(favorites.filter((f) => f.id !== id)),
    }),
    [isLoaded, rides, favorites, persistRides, persistFavorites],
  );

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}

export function useAppData(): AppData {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error('useAppData mora biti uporabljen znotraj AppDataProvider');
  return ctx;
}
