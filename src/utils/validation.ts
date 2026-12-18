// Preverjanje vnosa. Vsaka funkcija vrne sporočilo o napaki ali null, če je vnos pravilen.

export const ADDRESS_MIN_LENGTH = 5;
export const ADDRESS_MAX_LENGTH = 80;
export const DISTANCE_MIN_KM = 0.5;
export const DISTANCE_MAX_KM = 300;
export const LABEL_MAX_LENGTH = 20;
export const NOTE_MAX_LENGTH = 120;

export function validateAddress(value: string, fieldName: string): string | null {
  const text = value.trim();
  if (text.length === 0) return `Vnesi ${fieldName}.`;
  if (text.length < ADDRESS_MIN_LENGTH) return `Naslov mora imeti vsaj ${ADDRESS_MIN_LENGTH} znakov.`;
  if (text.length > ADDRESS_MAX_LENGTH) return `Naslov je predolg (največ ${ADDRESS_MAX_LENGTH} znakov).`;
  if (!/[A-Za-zČŠŽčšžĆćĐđ]/.test(text)) return 'Naslov mora vsebovati ime ulice ali kraja.';
  return null;
}

// Pretvori vnos razdalje (sprejme tudi decimalno vejico) v število ali vrne napako.
export function parseDistance(value: string): { km: number | null; error: string | null } {
  const text = value.trim().replace(',', '.');
  if (text.length === 0) return { km: null, error: 'Vnesi približno razdaljo v km.' };
  const km = Number(text);
  if (!Number.isFinite(km)) return { km: null, error: 'Razdalja mora biti število, npr. 4,5.' };
  if (km < DISTANCE_MIN_KM || km > DISTANCE_MAX_KM) {
    return { km: null, error: `Razdalja mora biti med ${DISTANCE_MIN_KM} in ${DISTANCE_MAX_KM} km.` };
  }
  return { km, error: null };
}

export function validateLabel(value: string, existingLabels: string[]): string | null {
  const text = value.trim();
  if (text.length === 0) return 'Vnesi ime naslova, npr. "Služba".';
  if (text.length > LABEL_MAX_LENGTH) return `Ime je predolgo (največ ${LABEL_MAX_LENGTH} znakov).`;
  if (existingLabels.some((l) => l.toLowerCase() === text.toLowerCase())) {
    return 'Naslov s tem imenom že obstaja.';
  }
  return null;
}

export function validateNote(value: string): string | null {
  return value.trim().length > NOTE_MAX_LENGTH ? `Opomba je predolga (največ ${NOTE_MAX_LENGTH} znakov).` : null;
}
