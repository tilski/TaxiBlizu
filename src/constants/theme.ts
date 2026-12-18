// Enoten videz: vse barve, pisave in razmiki so določeni samo tukaj.

export const colors = {
  primary: '#FFC529', // taksi rumena
  primaryDark: '#E0A800',
  onPrimary: '#1A1A1A', // besedilo na rumeni podlagi (kontrast > 10:1)
  background: '#F6F6F4',
  surface: '#FFFFFF',
  text: '#1A1A1A',
  textMuted: '#55575C', // kontrast na beli > 7:1
  border: '#D9DADD',
  success: '#1E7B3A',
  successBg: '#E3F4E8',
  danger: '#B3261E',
  dangerBg: '#FCE8E6',
  info: '#1F4E8C',
  infoBg: '#E5EEFA',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 20,
  pill: 999,
} as const;

export const fontSize = {
  small: 14,
  body: 16,
  large: 18,
  title: 22,
  heading: 28,
} as const;

export const fontWeight = {
  regular: '400',
  medium: '600',
  bold: '700',
} as const;

// Najmanjša velikost za tapljive elemente (smernice za dostopnost).
export const touchTarget = 48;

// Največja širina vsebine, da je aplikacija pregledna tudi na tablicah.
export const maxContentWidth = 640;
