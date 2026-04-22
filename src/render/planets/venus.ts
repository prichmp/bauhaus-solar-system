import type { PlanetRenderProps } from './index';
import { dayNightDisk } from '../dayNightDisk';

export function drawVenus(
  ctx: CanvasRenderingContext2D,
  { radius, palette }: PlanetRenderProps,
): void {
  dayNightDisk(ctx, radius, {
    day: palette.yellow,
    night: palette.ink,
    stroke: palette.ink,
    strokeWidth: 1,
  });
}
