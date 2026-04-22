import type { PlanetRenderProps } from './index';
import { dayNightDisk } from '../dayNightDisk';

/** Ganymede — largest of the four, rendered in the deep Bauhaus blue. */
export function drawGanymede(
  ctx: CanvasRenderingContext2D,
  { radius, palette }: PlanetRenderProps,
): void {
  dayNightDisk(ctx, radius, {
    day: '#82868b',
    night: palette.night,
    stroke: palette.ink,
    strokeWidth: 1,
  });
}
