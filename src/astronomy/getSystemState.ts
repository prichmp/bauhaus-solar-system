import { Body, GeoMoon, HelioVector, JupiterMoons } from 'astronomy-engine';
import {
  JUPITER_MOON_ORDER,
  PLANET_ORDER,
  type JupiterMoonName,
  type JupiterMoonState,
  type MoonState,
  type PlanetName,
  type PlanetState,
  type SystemState,
} from './types';

const BODY_BY_NAME: Record<PlanetName, Body> = {
  mercury: Body.Mercury,
  venus: Body.Venus,
  earth: Body.Earth,
  mars: Body.Mars,
  jupiter: Body.Jupiter,
  saturn: Body.Saturn,
  uranus: Body.Uranus,
  neptune: Body.Neptune,
  pluto: Body.Pluto,
};

const TWO_PI = Math.PI * 2;

function wrapAngle(a: number): number {
  const m = a % TWO_PI;
  if (m > Math.PI) return m - TWO_PI;
  if (m < -Math.PI) return m + TWO_PI;
  return m;
}

function planetState(name: PlanetName, date: Date): PlanetState {
  const v = HelioVector(BODY_BY_NAME[name], date);
  const heliocentricLongitude = Math.atan2(v.y, v.x);
  return {
    name,
    heliocentricLongitude,
    sunDirection: wrapAngle(heliocentricLongitude + Math.PI),
  };
}

function moonState(date: Date): MoonState {
  const v = GeoMoon(date);
  return { geocentricLongitude: Math.atan2(v.y, v.x) };
}

function jupiterMoonStates(date: Date): JupiterMoonState[] {
  const info = JupiterMoons(date);
  const lookup: Record<JupiterMoonName, { x: number; y: number }> = {
    io: info.io,
    europa: info.europa,
    ganymede: info.ganymede,
    callisto: info.callisto,
  };
  return JUPITER_MOON_ORDER.map((name) => ({
    name,
    jovicentricLongitude: Math.atan2(lookup[name].y, lookup[name].x),
  }));
}

export function getSystemState(date: Date): SystemState {
  return {
    planets: PLANET_ORDER.map((name) => planetState(name, date)),
    moon: moonState(date),
    jupiterMoons: jupiterMoonStates(date),
  };
}
