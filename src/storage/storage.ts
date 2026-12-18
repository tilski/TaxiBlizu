import AsyncStorage from '@react-native-async-storage/async-storage';

// Ključi za lokalno shranjevanje. Številka različice omogoča kasnejšo migracijo podatkov.
export const STORAGE_KEYS = {
  rides: 'taxiblizu:v1:rides',
  favorites: 'taxiblizu:v1:favorites',
} as const;

// Prebere seznam iz pomnilnika. Če podatkov ni ali so pokvarjeni, vrne `fallback`.
export async function loadList<T>(key: string, fallback: T[]): Promise<T[]> {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (raw === null) return fallback;
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : fallback;
  } catch (error) {
    console.warn(`Branje "${key}" ni uspelo`, error);
    return fallback;
  }
}

// Shrani seznam. Vrne true ob uspehu, da lahko zaslon prikaže povratno informacijo.
export async function saveList<T>(key: string, items: T[]): Promise<boolean> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(items));
    return true;
  } catch (error) {
    console.warn(`Shranjevanje "${key}" ni uspelo`, error);
    return false;
  }
}
