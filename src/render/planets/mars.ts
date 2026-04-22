import type { PlanetRenderProps } from './index';
import { dayNightDisk } from '../dayNightDisk';

export function drawMars(
  ctx: CanvasRenderingContext2D,
  { radius, palette }: PlanetRenderProps,
): void {
  dayNightDisk(ctx, radius, {
    day: palette.red,
    night: palette.ink,
    stroke: palette.ink,
    strokeWidth: 1,
  });
}
