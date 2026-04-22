export type PlanetName =
  | 'mercury'
  | 'venus'
  | 'earth'
  | 'mars'
  | 'jupiter'
  | 'saturn'
  | 'uranus'
  | 'neptune'
  | 'pluto';

export const PLANET_ORDER: readonly PlanetName[] = [
  'mercury',
  'venus',
  'earth',
  'mars',
  'jupiter',
  'saturn',
  'uranus',
  'neptune',
  'pluto',
] as const;

export type JupiterMoonName = 'io' | 'europa' | 'ganymede' | 'callisto';

export const JUPITER_MOON_ORDER: readonly JupiterMoonName[] = [
  'io',
  'europa',
  'ganymede',
  'callisto',
] as const;

export interface PlanetState {
  name: PlanetName;
  /** Heliocentric ecliptic longitude in radians (from astronomy-engine HelioVector, J2000). */
  heliocentricLongitude: number;
  /**
   * Angle (radians) from the planet toward the Sun in the render's coordinate frame.
   * With the Sun at the render origin and the canvas y-axis flipped so "up" is +y,
   * this is heliocentricLongitude + π (wrapped to [-π, π]).
   */
  sunDirection: number;
}

export interface MoonState {
  /**
   * Geocentric ecliptic longitude in radians — the moon's angular position
   * around Earth. Drives the moon's stylized canvas placement; combined with
   * Earth's heliocentric position and the canvas Sun position, this yields the
   * correct lunar phase by construction (the lit hemisphere always faces the Sun).
   */
  geocentricLongitude: number;
}

export interface JupiterMoonState {
  name: JupiterMoonName;
  /** Jovicentric longitude in radians — angular position around Jupiter (EQJ projected to xy). */
  jovicentricLongitude: number;
}

export interface SystemState {
  planets: PlanetState[];
  moon: MoonState;
  jupiterMoons: JupiterMoonState[];
}
