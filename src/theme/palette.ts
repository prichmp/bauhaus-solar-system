export const palette = {
  bg: '#f1f0eb',
  ink: '#1d1d1d',
  red: '#e63946',
  blue: '#1d3557',
  yellow: '#f1c40f',
  /** Night-side of planets: same as ink but named for clarity. */
  night: '#1d1d1d',
} as const;

export type Palette = typeof palette;
