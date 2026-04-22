import type { PlanetState } from '../astronomy/types';
import type { Palette } from '../theme/palette';
import type { PlanetLayout } from '../theme/layout';
import { PLANET_RENDERERS } from './planets';

export interface DrawPlanetContext {
  sunX: number;
  sunY: number;
  /** Reference length — multiply a layout fraction by `unit` to get pixels. */
  unit: number;
  palette: Palette;
}

/**
 * Places a planet on its stylized orbit and rotates the frame so the Sun is at +x.
 * Canvas y grows downward, so we flip the sin() term to keep counterclockwise
 * longitude progression (as viewed from ecliptic north).
 */
export function drawPlanet(
  ctx: CanvasRenderingContext2D,
  state: PlanetState,
  planetLayout: PlanetLayout,
  scene: DrawPlanetContext,
): void {
  const { unit, sunX, sunY, palette } = scene;
  const lon = state.heliocentricLongitude;
  const orbitRadiusPx = planetLayout.orbitRadius * unit;
  const orbitX = sunX + orbitRadiusPx * Math.cos(lon);
  const orbitY = sunY - orbitRadiusPx * Math.sin(lon);

  const rotation = Math.atan2(sunY - orbitY, sunX - orbitX);
  const radiusPx = planetLayout.size * unit;

  ctx.save();
  ctx.translate(orbitX, orbitY);
  ctx.rotate(rotation);
  PLANET_RENDERERS[state.name](ctx, { radius: radiusPx, palette });
  ctx.restore();
}
