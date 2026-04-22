import type { JupiterMoonName, PlanetName } from '../astronomy/types';

/**
 * All numeric fields below are expressed as fractions of a single reference
 * length `unit = min(canvasWidth, canvasHeight)`. Orbit radii, sun radius,
 * planet sizes, and the grid spacing all scale off of `unit` so the composition
 * stays self-consistent at any viewport.
 */

export type OrbitStyle =
  | 'full'
  | 'arc-upper'
  | 'arc-lower'
  | 'arc-left'
  | 'arc-right'
  | 'chord'
  | 'none';

export interface PlanetLayout {
  orbitRadius: number;
  size: number;
  orbit: OrbitStyle;
}

export interface SatelliteLayout {
  /** Stylized distance from parent body's center, fraction of `unit`. Not to scale. */
  orbitRadius: number;
  size: number;
}

export interface SceneLayout {
  /** Sun position as fraction of [width, height]. Asymmetric on purpose. */
  sunCenter: readonly [number, number];
  sunRadius: number;
  planets: Record<PlanetName, PlanetLayout>;
  moon: SatelliteLayout;
  jupiterMoons: Record<JupiterMoonName, SatelliteLayout>;
}

export const sceneLayout: SceneLayout = {
  sunCenter: [0.36, 0.5],
  sunRadius: 0.07,
  planets: {
    mercury: { orbitRadius: 0.1, size: 0.012, orbit: 'full' },
    venus: { orbitRadius: 0.14, size: 0.018, orbit: 'arc-upper' },
    earth: { orbitRadius: 0.185, size: 0.02, orbit: 'full' },
    mars: { orbitRadius: 0.235, size: 0.016, orbit: 'arc-right' },
    jupiter: { orbitRadius: 0.3, size: 0.04, orbit: 'full' },
    saturn: { orbitRadius: 0.37, size: 0.033, orbit: 'arc-lower' },
    uranus: { orbitRadius: 0.43, size: 0.025, orbit: 'chord' },
    neptune: { orbitRadius: 0.48, size: 0.025, orbit: 'arc-left' },
    // Pluto's orbit is famously eccentric and inclined — drawing no orbit
    // ring lets it sit alone, the dwarf-planet outsider, true to Bauhaus
    // asymmetric balance.
    pluto: { orbitRadius: 0.54, size: 0.011, orbit: 'none' },
  },
  moon: { orbitRadius: 0.04, size: 0.009 },
  // Stylized — preserves real ordering (Io closest, Callisto outermost) and
  // approximate relative sizing (Ganymede largest, Europa smallest).
  jupiterMoons: {
    io: { orbitRadius: 0.058, size: 0.006 },
    europa: { orbitRadius: 0.075, size: 0.005 },
    ganymede: { orbitRadius: 0.095, size: 0.007 },
    callisto: { orbitRadius: 0.118, size: 0.0065 },
  },
};
